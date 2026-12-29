<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/xcov.rb
-->

# xcov


Nice code coverage reports without hassle




> Create nice code coverage reports and post coverage summaries on Slack *(xcov gem is required)*.<br>More information: [https://github.com/fastlane-community/xcov](https://github.com/fastlane-community/xcov).


xcov ||
---|---
Supported platforms | ios, mac
Author | @nakiostudio



## Example {#examples}

```ruby
xcov(
  workspace: "YourWorkspace.xcworkspace",
  scheme: "YourScheme",
  output_directory: "xcov_output"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `workspace` | Path the workspace file | XCOV_<wbr>WORKSPACE | 
  `project` | Path the project file | XCOV_<wbr>PROJECT | 
  `scheme` | The project's scheme. Make sure it's marked as `Shared` | XCOV_<wbr>SCHEME | 
  `configuration` | The configuration used when building the app. Defaults to 'Release' | XCOV_<wbr>CONFIGURATION | 
  `source_directory` | The path to project's root directory | XCOV_<wbr>SOURCE_<wbr>DIRECTORY | 
  `derived_data_path` | The directory where build products and other derived data will go | XCOV_<wbr>DERIVED_<wbr>DATA_<wbr>PATH | 
  `xccov_file_direct_path` | The path or array of paths to the xccoverage/xccovreport/xcresult files to parse to generate code coverage | XCOV_<wbr>FILE_<wbr>DIRECT_<wbr>PATH | 
  `output_directory` | The directory in which all reports will be stored | XCOV_<wbr>OUTPUT_<wbr>DIRECTORY | [*](#parameters-legend-dynamic)
  `cloned_source_packages_path` | Sets a custom path for Swift Package Manager dependencies | XCOV_<wbr>CLONED_<wbr>SOURCE_<wbr>PACKAGES_<wbr>PATH | 
  `use_system_scm` | Lets xcodebuild use system's scm configuration | XCOV_<wbr>USE_<wbr>SYSTEM_<wbr>SCM | `false`
  `is_swift_package` | Enables generating coverage reports for Package.swift derived projects | XCOV_<wbr>IS_<wbr>SWIFT_<wbr>PACKAGE | `false`
  `html_report` | Produce an HTML report | XCOV_<wbr>HTML_<wbr>REPORT | `true`
  `markdown_report` | Produce a Markdown report | XCOV_<wbr>MARKDOWN_<wbr>REPORT | `false`
  `json_report` | Produce a JSON report | XCOV_<wbr>JSON_<wbr>REPORT | `false`
  `minimum_coverage_percentage` | Raise exception if overall coverage percentage is under this value (ie. 75) | XCOV_<wbr>MINIMUM_<wbr>COVERAGE_<wbr>PERCENTAGE | `0`
  `slack_url` | Create an Incoming WebHook for your Slack group to post results there | SLACK_<wbr>URL | 
  `slack_channel` | #channel or @username | XCOV_<wbr>SLACK_<wbr>CHANNEL | 
  `skip_slack` | Don't publish to slack, even when an URL is given | XCOV_<wbr>SKIP_<wbr>SLACK | `false`
  `slack_username` | The username which is used to publish to slack | XCOV_<wbr>SLACK_<wbr>USERNAME | `xcov`
  `slack_message` | The message which is published together with a successful report | XCOV_<wbr>SLACK_<wbr>MESSAGE | `Your *xcov* coverage report`
  `ignore_file_path` | Relative or absolute path to the file containing the list of ignored files | XCOV_<wbr>IGNORE_<wbr>FILE_<wbr>PATH | [*](#parameters-legend-dynamic)
  `include_test_targets` | Enables coverage reports for .xctest targets | XCOV_<wbr>INCLUDE_<wbr>TEST_<wbr>TARGETS | `false`
  `include_zero_targets` | Final report will include target even if the coverage is 0% | XCOV_<wbr>INCLUDE_<wbr>ZERO_<wbr>TARGETS | `true`
  `exclude_targets` | Comma separated list of targets to exclude from coverage report | XCOV_<wbr>EXCLUDE_<wbr>TARGETS | 
  `include_targets` | Comma separated list of targets to include in coverage report. If specified then exlude_targets will be ignored | XCOV_<wbr>INCLUDE_<wbr>TARGETS | 
  `only_project_targets` | Display the coverage only for main project targets (e.g. skip Pods targets) | XCOV_<wbr>ONLY_<wbr>PROJECT_<wbr>TARGETS | `false`
  `disable_coveralls` | Add this flag to disable automatic submission to Coveralls | DISABLE_<wbr>COVERALLS | `false`
  `coveralls_service_name` | Name of the CI service compatible with Coveralls. i.e. travis-ci. This option must be defined along with coveralls_service_job_id | COVERALLS_<wbr>SERVICE_<wbr>NAME | 
  `coveralls_service_job_id` | Name of the current job running on a CI service compatible with Coveralls. This option must be defined along with coveralls_service_name | COVERALLS_<wbr>SERVICE_<wbr>JOB_<wbr>ID | 
  `coveralls_repo_token` | Repository token to be used by integrations not compatible with Coveralls | COVERALLS_<wbr>REPO_<wbr>TOKEN | 
  `xcconfig` | Use an extra XCCONFIG file to build your app | XCOV_<wbr>XCCONFIG | 
  `ideFoundationPath` | Absolute path to the IDEFoundation.framework binary | XCOV_<wbr>IDE_<wbr>FOUNDATION_<wbr>PATH | [*](#parameters-legend-dynamic)
  `legacy_support` | Whether xcov should parse a xccoverage file instead on xccovreport | XCOV_<wbr>LEGACY_<wbr>SUPPORT | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action xcov
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run xcov
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run xcov parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/xcov.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
