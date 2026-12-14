<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/spm.rb
-->

# spm


Runs Swift Package Manager on your project







spm ||
---|---
Supported platforms | ios, android, mac
Author | @fjcaetano, @nxtstep



## Examples {#examples}

```ruby
spm
```

```ruby
spm(
  command: "build",
  scratch_path: "./build",
  configuration: "release"
)
```

```ruby
spm(
  command: "generate-xcodeproj",
  xcconfig: "Package.xcconfig"
)
```

```ruby
spm(
  command: "test",
  parallel: true
)
```

```ruby
spm(
  simulator: "iphonesimulator"
)
```

```ruby
spm(
  simulator: "macosx",
  simulator_arch: "arm64"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `command` | The swift command (one of: build, test, clean, reset, update, resolve, generate-xcodeproj, init) | FL_<wbr>SPM_<wbr>COMMAND | `build`
  `enable_code_coverage` | Enables code coverage for the generated Xcode project when using the 'generate-xcodeproj' and the 'test' command | FL_<wbr>SPM_<wbr>ENABLE_<wbr>CODE_<wbr>COVERAGE | 
  `scratch_path` | Specify build/cache directory [default: ./.build] | FL_<wbr>SPM_<wbr>SCRATCH_<wbr>PATH | 
  `parallel` | Enables running tests in parallel when using the 'test' command | FL_<wbr>SPM_<wbr>PARALLEL | `false`
  `build_path` | **DEPRECATED!** `build_path` option is deprecated, use `scratch_path` instead - Specify build/cache directory [default: ./.build] | FL_<wbr>SPM_<wbr>BUILD_<wbr>PATH | 
  `package_path` | Change working directory before any other operation | FL_<wbr>SPM_<wbr>PACKAGE_<wbr>PATH | 
  `xcconfig` | Use xcconfig file to override swift package generate-xcodeproj defaults | FL_<wbr>SPM_<wbr>XCCONFIG | 
  `configuration` | Build with configuration (debug\|release) [default: debug] | FL_<wbr>SPM_<wbr>CONFIGURATION | 
  `disable_sandbox` | Disable using the sandbox when executing subprocesses | FL_<wbr>SPM_<wbr>DISABLE_<wbr>SANDBOX | `false`
  `xcpretty_output` | Specifies the output type for xcpretty. eg. 'test', or 'simple' | FL_<wbr>SPM_<wbr>XCPRETTY_<wbr>OUTPUT | 
  `xcpretty_args` | Pass in xcpretty additional command line arguments (e.g. '--test --no-color' or '--tap --no-utf'), requires xcpretty_output to be specified also | FL_<wbr>SPM_<wbr>XCPRETTY_<wbr>ARGS | 
  `skip_update` | Skip updating dependencies from their remote during a resolution | FL_<wbr>SPM_<wbr>SKIP_<wbr>UPDATE | `false`
  `verbose` | Increase verbosity of informational output | FL_<wbr>SPM_<wbr>VERBOSE | `false`
  `very_verbose` | Increase verbosity to include debug output | FL_<wbr>SPM_<wbr>VERY_<wbr>VERBOSE | `false`
  `simulator` | Specifies the simulator to pass for Swift Compiler (one of: iphonesimulator, macosx) | FL_<wbr>SPM_<wbr>SIMULATOR | 
  `simulator_arch` | Specifies the architecture of the simulator to pass for Swift Compiler (one of: x86_64, arm64). Requires the simulator option to be specified also, otherwise, it's ignored | FL_<wbr>SPM_<wbr>SIMULATOR_<wbr>ARCH | `arm64`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action spm
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run spm
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run spm parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/spm.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
