<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/git_submodule_update.rb
-->

# git_submodule_update


Executes a git submodule update command







git_submodule_update ||
---|---
Supported platforms | ios, android, mac
Author | @braunico



## Examples {#examples}

```ruby
git_submodule_update
```

```ruby
git_submodule_update(recursive: true)
```

```ruby
git_submodule_update(init: true)
```

```ruby
git_submodule_update(recursive: true, init: true)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `recursive` | Should the submodules be updated recursively? |  | `false`
  `init` | Should the submodules be initiated before update? |  | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action git_submodule_update
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run git_submodule_update
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run git_submodule_update parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/git_submodule_update.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
