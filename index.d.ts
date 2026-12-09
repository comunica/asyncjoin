
import {AsyncIterator, MultiTransformIterator, MultiTransformOptions, SimpleTransformIterator} from 'asynciterator';

export class DynamicNestedLoopJoin<L, R, T> extends MultiTransformIterator<L, T>
{
    constructor(left: AsyncIterator<L>, funRight: (left: L) => AsyncIterator<R>, funJoin: (left: L, right: R) => T);

    _createTransformer(leftItem: L): SimpleTransformIterator<L, T>;
}

// Hashes are compared as int32 (`hash | 0`), so `funJoin` must return null for items whose hashes collide
export class HashJoin<S, H extends number, T> extends AsyncIterator<T>
{
    constructor(left: AsyncIterator<S>, right: AsyncIterator<S>, funHash: (entry: S) => H, funJoin: (left: S, right: S) => T);
    protected hasResults(): boolean;
    close(): void;
    read(): T;
}

export class NestedLoopJoin<L, R, T> extends MultiTransformIterator<L, T>
{
    constructor(left: AsyncIterator<L>, right: AsyncIterator<R>, funJoin: (left: L, right: R) => T, options?: MultiTransformOptions<L, T>);
    close(): void;

    _createTransformer(leftItem: L): SimpleTransformIterator<L, T>;
}

export interface SymmetricHashJoinOptions
{
    // Maximum number of items read from each input per task (default 64), Infinity for no limit
    maxInputReadsPerTask?: number;
}

export class SymmetricHashJoin<S, H, T> extends AsyncIterator<T>
{
    constructor(left: AsyncIterator<S>, right: AsyncIterator<S>, funHash: (entry: S) => H, funJoin: (left: S, right: S) => T, options?: SymmetricHashJoinOptions);
    protected hasResults(): boolean;
    close(): void;
    read(): T;
}

export class MergeIterator<T> extends AsyncIterator<T>
{
    constructor(streams: T[]);
    protected _removeStream(stream: T): void;
    close(): void;
    read(): T;
}