# Changelog

## [1.0.5](https://github.com/Sallvainian/Pack-Manager/compare/v1.0.4...v1.0.5) (2026-12-22)


### Bug Fixes

* guard quits while operations are active ([#48](https://github.com/Sallvainian/Pack-Manager/issues/48)) ([2258dd4](https://github.com/Sallvainian/Pack-Manager/commit/2258dd42e05c2f8dead2bc57618234cbecfbad2b))

## [1.0.4](https://github.com/Sallvainian/Pack-Manager/compare/v1.0.3...v1.0.4) (2026-12-22)


### Bug Fixes

* **rustup:** recognize lowercase "update available" lines ([4e0c7a6](https://github.com/Sallvainian/Pack-Manager/commit/4e0c7a6bced3e46f1b0fd5a00ece7fa6ffb9e186))
* **uv:** stop offering updates a tool's version limits rule out ([8cb3e80](https://github.com/Sallvainian/Pack-Manager/commit/8cb3e809b1e2ccca96261947a2f2c234dfc949ec))

## [1.0.3](https://github.com/Sallvainian/Pack-Manager/compare/v1.0.2...v1.0.3) (2026-11-28)


### Bug Fixes

* **rustup:** treat `rustup check` exit 100 as updates available ([f802fdc](https://github.com/Sallvainian/Pack-Manager/commit/f802fdcb67850f50df1347d63b50a02b260b30ac))

## [1.0.2](https://github.com/Sallvainian/Pack-Manager/compare/v1.0.1...v1.0.2) (2026-08-18)


### Bug Fixes

* **ui:** use the palette's dark ink on bright accent fills ([a201fb0](https://github.com/Sallvainian/Pack-Manager/commit/a201fb0f5b49787c9232e78d6f182d844b777f2d))

## [1.0.1](https://github.com/Sallvainian/Pack-Manager/compare/v1.0.0...v1.0.1) (2026-07-25)


### Bug Fixes

* restore window dragging from the title bar ([#33](https://github.com/Sallvainian/Pack-Manager/issues/33)) ([03e03fa](https://github.com/Sallvainian/Pack-Manager/commit/03e03fa5c04f84cb8eefd09761e66864b3ff3ed0))

## [1.0.0](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.9...v1.0.0) (2026-07-25)


### ⚠ BREAKING CHANGES

* Pack-Manager now requires macOS 15.0 (Sequoia) or later. Installations on macOS 11-14 will not launch after updating. The universal build and both updater targets are retained; only the supported-version floor changes.

### Bug Fixes

* declare minimum supported macOS version ([8580a50](https://github.com/Sallvainian/Pack-Manager/commit/8580a50bd79dd89afd3268d821efbd4f61249ec5))

## [0.2.9](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.8...v0.2.9) (2026-07-24)


### Bug Fixes

* **ui:** keep the package-row checkbox in sync with the store ([40c1798](https://github.com/Sallvainian/Pack-Manager/commit/40c17986470fe29478319fcdc6618730a9078890))

## [0.2.8](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.7...v0.2.8) (2026-07-24)


### Bug Fixes

* **uv:** parse populated outdated output ([3a4b8b4](https://github.com/Sallvainian/Pack-Manager/commit/3a4b8b4a2dec280f617b35af2d0b3fe95fd93fd8))

## [0.2.7](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.6...v0.2.7) (2026-07-22)


### Bug Fixes

* harden command trust boundaries ([#18](https://github.com/Sallvainian/Pack-Manager/issues/18)) ([1c45834](https://github.com/Sallvainian/Pack-Manager/commit/1c45834832017da79e6152a9e8bd3b88ec805839))

## [0.2.6](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.5...v0.2.6) (2026-07-22)


### Bug Fixes

* **update:** stop the post-update focus depending on a hardcoded window label ([54243bd](https://github.com/Sallvainian/Pack-Manager/commit/54243bd99df56fdf8bf5df3661a1720f58202b6a))

## [0.2.5](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.4...v0.2.5) (2026-07-22)


### Bug Fixes

* **ci:** build the release from its tag, not the triggering commit ([b586edf](https://github.com/Sallvainian/Pack-Manager/commit/b586edfad349ceb1e8dfdb18997a5e41163e6274))

## [0.2.4](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.3...v0.2.4) (2026-07-22)


### Bug Fixes

* **ci:** find the release PR by label instead of the action output ([9f6c152](https://github.com/Sallvainian/Pack-Manager/commit/9f6c152d6b35100a05d20aa95a9c250be4f35ca6))
* **ui:** drop the duplicate Refresh All / Update Everything from the dashboard ([17c8ccb](https://github.com/Sallvainian/Pack-Manager/commit/17c8ccb730f008f22a7da8e816ac75119a1a513c))

## [0.2.3](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.2...v0.2.3) (2026-07-22)


### Bug Fixes

* **log:** break the line after mas's unterminated progress notice ([373c6d8](https://github.com/Sallvainian/Pack-Manager/commit/373c6d8c636219bc7f9ae3bec17ab99aa71d2b33))
* **log:** break the line after mas's unterminated progress notice ([83ae2b8](https://github.com/Sallvainian/Pack-Manager/commit/83ae2b833c9397b759be38df11b1581a4cf14316))

## [0.2.2](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.1...v0.2.2) (2026-07-22)


### Bug Fixes

* **update:** bring the updated build to the front after restart ([88340d0](https://github.com/Sallvainian/Pack-Manager/commit/88340d07033fe35d9329151fa79d0fe4b0a5c925))
* **update:** bring the updated build to the front after restart ([7430337](https://github.com/Sallvainian/Pack-Manager/commit/7430337070486d871ae5cee9ed809405fef2c80e))

## [0.2.1](https://github.com/Sallvainian/Pack-Manager/compare/v0.2.0...v0.2.1) (2026-07-22)


### Bug Fixes

* **ui:** scale down the outdated-count numeral on manager cards ([1bb4c63](https://github.com/Sallvainian/Pack-Manager/commit/1bb4c6374b83430f624a0f3afaa51c5bb6f26163))
* **ui:** scale down the outdated-count numeral on manager cards ([36f75d4](https://github.com/Sallvainian/Pack-Manager/commit/36f75d411345c0d1af1a724562c721a96229d482))

## [0.2.0](https://github.com/Sallvainian/Pack-Manager/compare/v0.1.1...v0.2.0) (2026-07-22)


### Features

* add in-app auto-update ([dd535fa](https://github.com/Sallvainian/Pack-Manager/commit/dd535fa1b55266e13e3836c1b9820de0686ed725))
* in-app auto-update ([5e7466a](https://github.com/Sallvainian/Pack-Manager/commit/5e7466a0acbd50cdcca4fbcb25d6c1925a3780cf))

## [0.1.1](https://github.com/Sallvainian/Pack-Manager/compare/v0.1.0...v0.1.1) (2026-07-22)


### Bug Fixes

* **ui:** stop the status chip wrapping into the version delta column ([20fdce1](https://github.com/Sallvainian/Pack-Manager/commit/20fdce1693bc04f1eb338541cb48d0af88a8dcc6))

## 0.1.0 (2026-07-22)


### Bug Fixes

* Refresh All re-runs manager detection so newly installed managers are picked up live ([9ac35ca](https://github.com/Sallvainian/Pack-Manager/commit/9ac35ca445fcd548fe9f627b6a314f4142913437))


### Miscellaneous Chores

* set up automated releases (release-please + signed, notarized builds) ([ace2d5b](https://github.com/Sallvainian/Pack-Manager/commit/ace2d5b2828f48084e1e775e9c0f58625f1b126b))
