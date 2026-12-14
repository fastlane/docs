<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/xcodebuild.rb
-->

# xctest


Runs tests on the given simulator







xctest ||
---|---
Supported platforms | ios, mac
Author | @dtrenz



## Example {#examples}

```ruby
xctest(
  destination: "name=iPhone 7s,OS=10.0"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `archive` | Set to true to build archive |  |
  `archive_path` | The path to archive the to. Must contain `.xcarchive` |  |
  `workspace` | The workspace to use |  |
  `scheme` | The scheme to build |  |
  `build_settings` | Hash of additional build information |  |
  `xcargs` | Pass additional xcodebuild options |  |
  `destination` | The simulator to use, e.g. "name=iPhone 5s,OS=8.1" |  |
  `destination_timeout` | The timeout for connecting to the simulator, in seconds |  |
  `enable_code_coverage` | Turn code coverage on or off when testing. eg. true\|false. Requires Xcode 7+ |  |
  `output_style` | Set the output format to one of: :standard (Colored UTF8 output, default), :basic (black & white ASCII output) |  |
  `xcodebuild_architecture` | Allows to set the architecture that `xcodebuild` is run with, for example to force it to run under Rosetta on an Apple Silicon mac |  |
  `buildlog_path` | The path where the xcodebuild.log will be created, by default it is created in ~/Library/Logs/fastlane/xcbuild |  |
  `raw_buildlog` | Set to true to see xcodebuild raw output. Default value is false |  |
  `xcpretty_output` | specifies the output type for xcpretty. eg. 'test', or 'simple' |  |
  `xcpretty_utf` | Specifies xcpretty should use utf8 when reporting builds. This has no effect when raw_buildlog is specified. |  |

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action xctest
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run xctest
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run xctest parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/xcodebuild.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
