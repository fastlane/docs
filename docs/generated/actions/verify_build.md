<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/verify_build.rb
-->

# verify_build


Able to verify various settings in ipa file




> Verifies that the built app was built using the expected build resources. This is relevant for people who build on machines that are used to build apps with different profiles, certificates and/or bundle identifiers to guard against configuration mistakes.


verify_build ||
---|---
Supported platforms | ios
Author | @CodeReaper



## Example {#examples}

```ruby
verify_build(
  provisioning_type: "distribution",
  bundle_identifier: "com.example.myapp"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `provisioning_type` | Required type of provisioning | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>PROVISIONING_<wbr>TYPE | 
  `provisioning_uuid` | Required UUID of provisioning profile | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>PROVISIONING_<wbr>UUID | 
  `team_identifier` | Required team identifier | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>TEAM_<wbr>IDENTIFIER | 
  `team_name` | Required team name | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>TEAM_<wbr>NAME | 
  `app_name` | Required app name | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>APP_<wbr>NAME | 
  `bundle_identifier` | Required bundle identifier | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>BUNDLE_<wbr>IDENTIFIER | 
  `ipa_path` | Explicitly set the ipa path | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>IPA_<wbr>PATH | 
  `build_path` | Explicitly set the ipa, app or xcarchive path | FL_<wbr>VERIFY_<wbr>BUILD_<wbr>BUILD_<wbr>PATH | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action verify_build
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run verify_build
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run verify_build parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/verify_build.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
