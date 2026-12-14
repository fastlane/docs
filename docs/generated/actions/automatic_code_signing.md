<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/automatic_code_signing.rb
-->

# automatic_code_signing


Configures Xcode's Codesigning options

> Please use `update_code_signing_settings` action instead.


> Configures Xcode's Codesigning options of all targets in the project


automatic_code_signing ||
---|---
Supported platforms | ios, mac
Author | @mathiasAichinger, @hjanuschka, @p4checo, @portellaa, @aeons
Returns | The current status (boolean) of codesigning after modification



## Examples {#examples}

```ruby
# enable automatic code signing
enable_automatic_code_signing
```

```ruby
enable_automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj"
)
```

```ruby
# disable automatic code signing
disable_automatic_code_signing
```

```ruby
disable_automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj"
)
```

```ruby
# also set team id
disable_automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj",
  team_id: "XXXX"
)
```

```ruby
# Only specific targets
disable_automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj",
  use_automatic_signing: false,
  targets: ["demo"]
)

```

```ruby
 # via generic action
automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj",
  use_automatic_signing: false
)
```

```ruby
automatic_code_signing(
  path: "demo-project/demo/demo.xcodeproj",
  use_automatic_signing: true
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `path` | Path to your Xcode project | FL_<wbr>PROJECT_<wbr>SIGNING_<wbr>PROJECT_<wbr>PATH | [*](#parameters-legend-dynamic)
  `use_automatic_signing` | Defines if project should use automatic signing | FL_<wbr>PROJECT_<wbr>USE_<wbr>AUTOMATIC_<wbr>SIGNING | `false`
  `team_id` | Team ID, is used when upgrading project | FASTLANE_<wbr>TEAM_<wbr>ID | 
  `targets` | Specify targets you want to toggle the signing mech. (default to all targets) | FL_<wbr>PROJECT_<wbr>SIGNING_<wbr>TARGETS | 
  `code_sign_identity` | Code signing identity type (iPhone Developer, iPhone Distribution) | FL_<wbr>CODE_<wbr>SIGN_<wbr>IDENTITY | 
  `profile_name` | Provisioning profile name to use for code signing | FL_<wbr>PROVISIONING_<wbr>PROFILE_<wbr>SPECIFIER | 
  `profile_uuid` | Provisioning profile UUID to use for code signing | FL_<wbr>PROVISIONING_<wbr>PROFILE | 
  `bundle_identifier` | Application Product Bundle Identifier | FL_<wbr>APP_<wbr>IDENTIFIER | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action automatic_code_signing
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run automatic_code_signing
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run automatic_code_signing parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/automatic_code_signing.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
