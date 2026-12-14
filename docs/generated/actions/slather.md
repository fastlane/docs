<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/slather.rb
-->

# slather


Use slather to generate a code coverage report




> Slather works with multiple code coverage formats, including Xcode 7 code coverage.<br>Slather is available at [https://github.com/SlatherOrg/slather](https://github.com/SlatherOrg/slather).


slather ||
---|---
Supported platforms | ios, mac
Author | @mattdelves



## Example {#examples}

```ruby
slather(
  build_directory: "foo",
  input_format: "bah",
  scheme: "MyScheme",
  proj: "MyProject.xcodeproj"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `build_directory` | The location of the build output | FL_<wbr>SLATHER_<wbr>BUILD_<wbr>DIRECTORY | 
  `proj` | The project file that slather looks at. Leave it out for a Swift package (since slather 2.8.6) | FL_<wbr>SLATHER_<wbr>PROJ | 
  `workspace` | The workspace that slather looks at | FL_<wbr>SLATHER_<wbr>WORKSPACE | 
  `scheme` | Scheme to use when calling slather | FL_<wbr>SLATHER_<wbr>SCHEME | 
  `configuration` | Configuration to use when calling slather (since slather-2.4.1) | FL_<wbr>SLATHER_<wbr>CONFIGURATION | 
  `input_format` | The input format that slather should look for | FL_<wbr>SLATHER_<wbr>INPUT_<wbr>FORMAT | 
  `github` | Tell slather that it is running on GitHub Actions | FL_<wbr>SLATHER_<wbr>GITHUB_<wbr>ENABLED | 
  `buildkite` | Tell slather that it is running on Buildkite | FL_<wbr>SLATHER_<wbr>BUILDKITE_<wbr>ENABLED | 
  `teamcity` | Tell slather that it is running on TeamCity | FL_<wbr>SLATHER_<wbr>TEAMCITY_<wbr>ENABLED | 
  `jenkins` | Tell slather that it is running on Jenkins | FL_<wbr>SLATHER_<wbr>JENKINS_<wbr>ENABLED | 
  `travis` | Tell slather that it is running on TravisCI | FL_<wbr>SLATHER_<wbr>TRAVIS_<wbr>ENABLED | 
  `travis_pro` | Tell slather that it is running on TravisCI Pro | FL_<wbr>SLATHER_<wbr>TRAVIS_<wbr>PRO_<wbr>ENABLED | 
  `circleci` | Tell slather that it is running on CircleCI | FL_<wbr>SLATHER_<wbr>CIRCLECI_<wbr>ENABLED | 
  `coveralls` | Tell slather that it should post data to Coveralls | FL_<wbr>SLATHER_<wbr>COVERALLS_<wbr>ENABLED | 
  `simple_output` | Tell slather that it should output results to the terminal | FL_<wbr>SLATHER_<wbr>SIMPLE_<wbr>OUTPUT_<wbr>ENABLED | 
  `gutter_json` | Tell slather that it should output results as Gutter JSON format | FL_<wbr>SLATHER_<wbr>GUTTER_<wbr>JSON_<wbr>ENABLED | 
  `cobertura_xml` | Tell slather that it should output results as Cobertura XML format | FL_<wbr>SLATHER_<wbr>COBERTURA_<wbr>XML_<wbr>ENABLED | 
  `sonarqube_xml` | Tell slather that it should output results as SonarQube Generic XML format | FL_<wbr>SLATHER_<wbr>SONARQUBE_<wbr>XML_<wbr>ENABLED | 
  `llvm_cov` | Tell slather that it should output results as llvm-cov show format | FL_<wbr>SLATHER_<wbr>LLVM_<wbr>COV_<wbr>ENABLED | 
  `json` | Tell slather that it should output results as static JSON report | FL_<wbr>SLATHER_<wbr>JSON_<wbr>ENABLED | 
  `html` | Tell slather that it should output results as static HTML pages | FL_<wbr>SLATHER_<wbr>HTML_<wbr>ENABLED | 
  `show` | Tell slather that it should open static html pages automatically | FL_<wbr>SLATHER_<wbr>SHOW_<wbr>ENABLED | `false`
  `source_directory` | Tell slather the location of your source files | FL_<wbr>SLATHER_<wbr>SOURCE_<wbr>DIRECTORY | 
  `output_directory` | Tell slather the location of for your output files | FL_<wbr>SLATHER_<wbr>OUTPUT_<wbr>DIRECTORY | 
  `ignore` | Tell slather to ignore files matching a path or any path from an array of paths | FL_<wbr>SLATHER_<wbr>IGNORE | 
  `verbose` | Tell slather to enable verbose mode | FL_<wbr>SLATHER_<wbr>VERBOSE | 
  `use_bundle_exec` | Use bundle exec to execute slather. Make sure it is in the Gemfile | FL_<wbr>SLATHER_<wbr>USE_<wbr>BUNDLE_<wbr>EXEC | `false`
  `binary_basename` | Basename of the binary file, this should match the name of your bundle excluding its extension (i.e. YourApp [for YourApp.app bundle]) | FL_<wbr>SLATHER_<wbr>BINARY_<wbr>BASENAME | 
  `binary_file` | Binary file name to be used for code coverage | FL_<wbr>SLATHER_<wbr>BINARY_<wbr>FILE | 
  `arch` | Specify which architecture the binary file is in. Needed for universal binaries | FL_<wbr>SLATHER_<wbr>ARCH | 
  `source_files` | A Dir.glob compatible pattern used to limit the lookup to specific source files. Ignored in gcov mode | FL_<wbr>SLATHER_<wbr>SOURCE_<wbr>FILES | `false`
  `decimals` | The amount of decimals to use for % coverage reporting | FL_<wbr>SLATHER_<wbr>DECIMALS | `false`
  `ymlfile` | Relative path to a file used in place of '.slather.yml' | FL_<wbr>SLATHER_<wbr>YMLFILE | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action slather
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run slather
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run slather parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/slather.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
