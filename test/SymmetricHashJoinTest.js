const assert = require('assert');
const { ArrayIterator, IntegerIterator } = require('asynciterator');
const genericTest = require('./genericTest');
const SymmetricHashJoin = require('../join/SymmetricHashJoin');

function countReads (iterator)
{
    const read = iterator.read.bind(iterator);
    iterator.reads = 0;
    iterator.read = () =>
    {
        const item = read();
        if (item !== null)
            iterator.reads++;
        return item;
    };
    return iterator;
}

describe('SymmetricHashJoin', () =>
{
    genericTest.testStream((left, right, funJoin) => new SymmetricHashJoin(left, right, a => 1, funJoin));

    describe('with maxInputReadsPerTask 1', () =>
    {
        genericTest.testStream((left, right, funJoin) => new SymmetricHashJoin(left, right, a => 1, funJoin, { maxInputReadsPerTask: 1 }));
    });

    describe('with maxInputReadsPerTask Infinity', () =>
    {
        genericTest.testStream((left, right, funJoin) => new SymmetricHashJoin(left, right, a => 1, funJoin, { maxInputReadsPerTask: Infinity }));
    });

    describe('input reads', () =>
    {
        const funJoin = (left, right) => left === right ? { left, right } : null;

        it('reads at most 64 items from each input per task by default', () =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new IntegerIterator({ start: 1000, end: 1999 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin);
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 64);
            assert.strictEqual(right.reads, 64);
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 64);
            assert.strictEqual(right.reads, 64);
        });

        it('reads at most maxInputReadsPerTask items from each input per task', () =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new IntegerIterator({ start: 1000, end: 1999 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: 4 });
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 4);
            assert.strictEqual(right.reads, 4);
            assert.strictEqual(join.readable, false);
        });

        it('reads the other input when one input has no budget left', () =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new ArrayIterator([], { autoStart: false }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: 4 });
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 4);
            assert.strictEqual(right.reads, 0);
        });

        it('reads all items in a single read call without a limit', () =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new IntegerIterator({ start: 1000, end: 1999 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: Infinity });
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 1000);
            assert.strictEqual(right.reads, 1000);
        });

        it('treats a limit below 1 as 1', () =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new IntegerIterator({ start: 1000, end: 1999 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: 0 });
            assert.strictEqual(join.read(), null);
            assert.strictEqual(left.reads, 1);
            assert.strictEqual(right.reads, 1);
        });

        it('becomes readable again in a later task and produces all results', done =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 999 }));
            const right = countReads(new IntegerIterator({ start: 500, end: 1499 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: 4 });
            const results = [];
            join.on('data', data => results.push(data.left));
            join.on('end', () =>
            {
                assert.strictEqual(results.length, 500);
                assert.deepStrictEqual(results.sort((a, b) => a - b), Array.from({ length: 500 }, (_, i) => 500 + i));
                assert.strictEqual(left.reads, 1000);
                assert.strictEqual(right.reads, 1000);
                done();
            });
        });

        it('stops reading the inputs once enough results are read', done =>
        {
            const left = countReads(new IntegerIterator({ start: 0, end: 99999 }));
            const right = countReads(new IntegerIterator({ start: 0, end: 99999 }));
            const join = new SymmetricHashJoin(left, right, a => a, funJoin, { maxInputReadsPerTask: 16 });
            const results = [];
            join.on('data', data =>
            {
                results.push(data);
                if (results.length === 10)
                {
                    assert.ok(left.reads <= 32, `read ${left.reads} left items`);
                    assert.ok(right.reads <= 32, `read ${right.reads} right items`);
                    join.destroy();
                    done();
                }
            });
        });
    });
});
