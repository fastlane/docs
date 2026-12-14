<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/swiftlint.rb
-->

# swiftlint


Run swift code validation using SwiftLint







swiftlint ||
---|---
Supported platforms | ios, mac
Author | @KrauseFx



## Example {#examples}

```ruby
swiftlint(
  mode: :lint,      # SwiftLint mode: :lint (default) or :autocorrect
  path: "/path/to/lint",       # Specify path to lint (optional)
  output_file: "swiftlint.result.json", # The path of the output file (optional)
  config_file: ".swiftlint-ci.yml",     # The path of the configuration file (optional)
  files: [# List of files to process (optional)
    "AppDelegate.swift",
    "path/to/project/Model.swift"
  ],
  raise_if_swiftlint_error: true,      # Allow fastlane to raise an error if swiftlint fails
  ignore_exit_status: true    # Allow fastlane to continue even if SwiftLint returns a non-zero exit status

)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `mode` | SwiftLint mode: :lint, :fix, :autocorrect or :analyze | FL_<wbr>SWIFTLINT_<wbr>MODE | `:lint`
  `path` | Specify path to lint | FL_<wbr>SWIFTLINT_<wbr>PATH | 
  `output_file` | Path to output SwiftLint result | FL_<wbr>SWIFTLINT_<wbr>OUTPUT_<wbr>FILE | 
  `config_file` | Custom configuration file of SwiftLint | FL_<wbr>SWIFTLINT_<wbr>CONFIG_<wbr>FILE | 
  `strict` | Fail on warnings? (true/false) | FL_<wbr>SWIFTLINT_<wbr>STRICT | `false`
  `files` | List of files to process | FL_<wbr>SWIFTLINT_<wbr>FILES | 
  `ignore_exit_status` | Ignore the exit status of the SwiftLint command, so that serious violations                                                     don't fail the build (true/false) | FL_<wbr>SWIFTLINT_<wbr>IGNORE_<wbr>EXIT_<wbr>STATUS | `false`
  `raise_if_swiftlint_error` | Raises an error if swiftlint fails, so you can fail CI/CD jobs if necessary                                                     (true/false) | FL_<wbr>SWIFTLINT_<wbr>RAISE_<wbr>IF_<wbr>SWIFTLINT_<wbr>ERROR | `false`
  `reporter` | Choose output reporter. Available: xcode, json, csv, checkstyle, codeclimate,                                                      junit, html, emoji, sonarqube, markdown, github-actions-logging | FL_<wbr>SWIFTLINT_<wbr>REPORTER | 
  `quiet` | Don't print status logs like 'Linting <file>' & 'Done linting' | FL_<wbr>SWIFTLINT_<wbr>QUIET | `false`
  `executable` | Path to the `swiftlint` executable on your machine | FL_<wbr>SWIFTLINT_<wbr>EXECUTABLE | 
  `format` | Format code when mode is :autocorrect | FL_<wbr>SWIFTLINT_<wbr>FORMAT | `false`
  `no_cache` | Ignore the cache when mode is :autocorrect or :lint | FL_<wbr>SWIFTLINT_<wbr>NO_<wbr>CACHE | `false`
  `compiler_log_path` | Compiler log path when mode is :analyze | FL_<wbr>SWIFTLINT_<wbr>COMPILER_<wbr>LOG_<wbr>PATH | 
  `progress` | Show a live-updating progress bar instead of each file being processed | FL_<wbr>SWIFTLINT_<wbr>PROGRESS | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action swiftlint
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run swiftlint
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run swiftlint parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/swiftlint.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
