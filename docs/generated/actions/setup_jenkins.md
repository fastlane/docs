<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/setup_jenkins.rb
-->

# setup_jenkins


Setup xcodebuild, gym and scan for easier Jenkins integration




> - Adds and unlocks keychains from Jenkins 'Keychains and Provisioning Profiles Plugin'
- Sets unlocked keychain to be used by Match
- Sets code signing identity from Jenkins 'Keychains and Provisioning Profiles Plugin'
- Sets output directory to './output' (gym, scan and backup_xcarchive)
- Sets derived data path to './derivedData' (xcodebuild, gym, scan and clear_derived_data, carthage)
- Produce result bundle (gym and scan)
>
This action helps with Jenkins integration. Creates own derived data for each job. All build results like IPA files and archives will be stored in the `./output` directory.<br>The action also works with [Keychains and Provisioning Profiles Plugin](https://wiki.jenkins-ci.org/display/JENKINS/Keychains+and+Provisioning+Profiles+Plugin), the selected keychain will be automatically unlocked and the selected code signing identity will be used.<br>[Match](https://docs.fastlane.tools/actions/match/) will be also set up to use the unlocked keychain and set in read-only mode, if its environment variables were not yet defined.<br>By default this action will only work when _fastlane_ is executed on a CI system.


setup_jenkins ||
---|---
Supported platforms | ios, mac
Author | @bartoszj



## Example {#examples}

```ruby
setup_jenkins
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `force` | Force setup, even if not executed by Jenkins | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>FORCE | `false`
  `unlock_keychain` | Unlocks keychain | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>UNLOCK_<wbr>KEYCHAIN | `true`
  `add_keychain_to_search_list` | Add to keychain search list, valid values are true, false, :add, and :replace | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>ADD_<wbr>KEYCHAIN_<wbr>TO_<wbr>SEARCH_<wbr>LIST | `:replace`
  `set_default_keychain` | Set keychain as default | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>SET_<wbr>DEFAULT_<wbr>KEYCHAIN | `true`
  `keychain_path` | Path to keychain | KEYCHAIN_<wbr>PATH | 
  `keychain_password` | Keychain password | KEYCHAIN_<wbr>PASSWORD | `''`
  `set_code_signing_identity` | Set code signing identity from CODE_SIGNING_IDENTITY environment | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>SET_<wbr>CODE_<wbr>SIGNING_<wbr>IDENTITY | `true`
  `code_signing_identity` | Code signing identity | CODE_<wbr>SIGNING_<wbr>IDENTITY | 
  `output_directory` | The directory in which the ipa file should be stored in | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>OUTPUT_<wbr>DIRECTORY | `./output`
  `derived_data_path` | The directory where built products and other derived data will go | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>DERIVED_<wbr>DATA_<wbr>PATH | `./derivedData`
  `result_bundle` | Produce the result bundle describing what occurred will be placed | FL_<wbr>SETUP_<wbr>JENKINS_<wbr>RESULT_<wbr>BUNDLE | `true`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action setup_jenkins
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run setup_jenkins
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run setup_jenkins parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/setup_jenkins.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
