<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/setup_ci.rb
-->

# setup_ci


Setup the keychain and match to work with CI




> - Creates a new temporary keychain for use with match
- Switches match to `readonly` mode to not create new profiles/cert on CI
- Sets up log and test result paths to be easily collectible
>
This action helps with CI integration. Add this to the top of your Fastfile if you use CI.


setup_ci ||
---|---
Supported platforms | ios, mac
Author | @mollyIV, @svenmuennich



## Examples {#examples}

```ruby
setup_ci(
  provider: "circleci"
)
```

```ruby
setup_ci(
  provider: "circleci",
  timeout: 0
)
```

```ruby
setup_ci(
  provider: "circleci",
  timeout: 0,
  keychain_name: "custom_keychain_name"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `force` | Force setup, even if not executed by CI | FL_<wbr>SETUP_<wbr>CI_<wbr>FORCE | `false`
  `provider` | CI provider. If none is set, the provider is detected automatically | FL_<wbr>SETUP_<wbr>CI_<wbr>PROVIDER | 
  `timeout` | Set a custom timeout in seconds for keychain.  Set `0` if you want to specify 'no time-out' | FL_<wbr>SETUP_<wbr>CI_<wbr>TIMEOUT | `3600`
  `keychain_name` | Set a custom keychain name | FL_<wbr>SETUP_<wbr>CI_<wbr>KEYCHAIN_<wbr>NAME | `fastlane_tmp_keychain`
  `set_default_keychain` | Set the temporary keychain as the system default | FL_<wbr>SETUP_<wbr>CI_<wbr>SET_<wbr>DEFAULT_<wbr>KEYCHAIN | `true`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action setup_ci
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run setup_ci
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run setup_ci parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/setup_ci.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
