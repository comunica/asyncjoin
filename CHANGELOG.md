# Changelog
All notable changes to this project will be documented in this file.

<a name="v2.1.1"></a>
## [v2.1.1](https://github.com/comunica/asyncjoin/compare/v2.1.0...v2.1.1) - 2026-12-22

### Fixed
* [Fix hash joins never ending within a UnionIterator](https://github.com/comunica/asyncjoin/commit/f71496b09ec980d65683788071575c41b30f2813)

<a name="v2.1.0"></a>
## [v2.1.0](https://github.com/comunica/asyncjoin/compare/v2.0.1...v2.1.0) - 2026-12-09

### Added
* [Limit how many times SymmetricHashJoin can read per task (#26)](https://github.com/comunica/asyncjoin/commit/e078acb2b4ada2aade9162d5ac11b67db659124c)

<a name="v2.0.1"></a>
## [v2.0.1](https://github.com/comunica/asyncjoin/compare/v2.0.0...v2.0.1) - 2026-10-26

### Fixed
* [Fix HashJoin not being fully lazy (#25)](https://github.com/comunica/asyncjoin/commit/7241a31696d02143aec182cb728f0fb0b5e30bf9)

<a name="v2.0.0"></a>
## [v2.0.0](https://github.com/comunica/asyncjoin/compare/v1.2.5...v2.0.0) - 2026-10-26

### BREAKING CHANGES
* [Optimize HashJoin with SMI-aware hash table (#24)](https://github.com/comunica/asyncjoin/commit/45c69f43355d70fe54078aa921d3cd81aa3929fd)
    This means that HashJoin can only be used with (small) ints now.

<a name="v1.2.5"></a>
## [v1.2.5](https://github.com/comunica/asyncjoin/compare/v1.2.4...v1.2.5) - 2026-09-07

### Changed
* [Stop reading the right stream when the hash table is empty (#23)](https://github.com/comunica/asyncjoin/commit/d663a534c8dee20e76323bf02f332243604b2351)

<a name="v1.2.4"></a>
## [v1.2.4](https://github.com/comunica/asyncjoin/compare/v1.2.3...v1.2.4) - 2024-09-24

### Changed
* [Remove unneeded Map.has check in hash joins](https://github.com/comunica/asyncjoin/commit/11456bd33ea76d0145370c4ee2b2d1a3b072cd84)

<a name="v1.2.3"></a>
## [v1.2.3](https://github.com/comunica/asyncjoin/compare/v1.2.2...v1.2.3) - 2024-06-14

### Fixed
* [Fix HashJoin hanging for non-autoStarted iterators](https://github.com/comunica/asyncjoin/commit/8ec9c78b76fe43465b7bde6341e8d941a409e14e)

<a name="v1.2.2"></a>
## [v1.2.2](https://github.com/comunica/asyncjoin/compare/v1.2.1...v1.2.2) - 2024-06-11

### Fixed
* [Fix HashJoin not always being marked as readable](https://github.com/comunica/asyncjoin/commit/114b96e3dd0fc1415905ad8b8fe4e91ffd1d6e2f)

<a name="v1.2.1"></a>
## [v1.2.1](https://github.com/comunica/asyncjoin/compare/v1.2.0...v1.2.1) - 2024-05-22

### Fixed
* [Reduce memory usage of symmetric hash join](https://github.com/comunica/asyncjoin/commit/131c8ad2bdf8550a09a6f887408ab502c11ff982)

<a name="v1.2.0"></a>
## [v1.2.0](https://github.com/comunica/asyncjoin/compare/v1.1.2...v1.2.0) - 2024-03-15

### Changed
* [Update to asynciterator 3.9.0](https://github.com/comunica/asyncjoin/commit/cfb8831ed17576bd086746a38a62a5083b0d912c)

<a name="v1.1.2"></a>
## [v1.1.2](https://github.com/comunica/asyncjoin/compare/v1.1.0...v1.1.2) - 2023-01-31

### Fixed
* [Replace tail recursion with while loop in SymmetricHashJoin](https://github.com/comunica/asyncjoin/commit/892865ddeafaa0c2e18ad80c96ef258d31d509c3)

<a name="v1.1.1"></a>
## [v1.1.1](https://github.com/comunica/asyncjoin/compare/v1.1.0...v1.1.1) - 2022-08-18

### Fixed
* [Fix destroy calls not being propagated](https://github.com/comunica/asyncjoin/commit/acfa1be3cca724f98cd9411b71e72420ca950cfe)

<a name="v1.1.0"></a>
## [v1.1.0](https://github.com/comunica/asyncjoin/compare/v1.0.6...v1.1.0) - 2022-08-04

### Changed
* [Upgrade to asynciterator 3.6.0](https://github.com/comunica/asyncjoin/commit/9e9b0e01309f96b1c5a9462258fd270c0a051fce)

<a name="v1.0.6"></a>
## [v1.0.6](https://github.com/comunica/asyncjoin/compare/v1.0.3...v1.0.6) - 2022-07-06

### Fixed
* [Replace tail recursion with while loop in HashJoin](https://github.com/comunica/asyncjoin/commit/59bbc0d9849572817f33f0c922cff3a5481596a9)

<a name="v1.0.5"></a>
## v1.0.5 - 2022-07-06

Start tracking changelog
