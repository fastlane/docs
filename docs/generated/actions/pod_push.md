<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/pod_push.rb
-->

# pod_push


Push a Podspec to Trunk or a private repository







pod_push ||
---|---
Supported platforms | ios, mac
Author | @squarefrog



## Examples {#examples}

```ruby
# If no path is supplied then Trunk will attempt to find the first Podspec in the current directory.
pod_push
```

```ruby
# Alternatively, supply the Podspec file path
pod_push(path: "TSMessages.podspec")
```

```ruby
# You may also push to a private repo instead of Trunk
pod_push(path: "TSMessages.podspec", repo: "MyRepo")
```

```ruby
# If the podspec has a dependency on another private pod, then you will have to supply the sources you want the podspec to lint with for pod_push to succeed. Read more here - https://github.com/CocoaPods/CocoaPods/issues/2543.
pod_push(path: "TMessages.podspec", repo: "MyRepo", sources: ["https://github.com/username/Specs", "https://github.com/CocoaPods/Specs"])
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `use_bundle_exec` | Use bundle exec when there is a Gemfile presented | FL_<wbr>POD_<wbr>PUSH_<wbr>USE_<wbr>BUNDLE_<wbr>EXEC | `false`
  `path` | The Podspec you want to push | FL_<wbr>POD_<wbr>PUSH_<wbr>PATH | 
  `repo` | The repo you want to push. Pushes to Trunk by default | FL_<wbr>POD_<wbr>PUSH_<wbr>REPO | 
  `allow_warnings` | Allow warnings during pod push | FL_<wbr>POD_<wbr>PUSH_<wbr>ALLOW_<wbr>WARNINGS | 
  `use_libraries` | Allow lint to use static libraries to install the spec | FL_<wbr>POD_<wbr>PUSH_<wbr>USE_<wbr>LIBRARIES | 
  `sources` | The sources of repos you want the pod spec to lint with, separated by commas | FL_<wbr>POD_<wbr>PUSH_<wbr>SOURCES | 
  `swift_version` | The SWIFT_VERSION that should be used to lint the spec. This takes precedence over a .swift-version file | FL_<wbr>POD_<wbr>PUSH_<wbr>SWIFT_<wbr>VERSION | 
  `skip_import_validation` | Lint skips validating that the pod can be imported | FL_<wbr>POD_<wbr>PUSH_<wbr>SKIP_<wbr>IMPORT_<wbr>VALIDATION | 
  `skip_tests` | Lint skips building and running tests during validation | FL_<wbr>POD_<wbr>PUSH_<wbr>SKIP_<wbr>TESTS | 
  `use_json` | Convert the podspec to JSON before pushing it to the repo | FL_<wbr>POD_<wbr>PUSH_<wbr>USE_<wbr>JSON | 
  `verbose` | Show more debugging information | FL_<wbr>POD_<wbr>PUSH_<wbr>VERBOSE | `false`
  `use_modular_headers` | Use modular headers option during validation | FL_<wbr>POD_<wbr>PUSH_<wbr>USE_<wbr>MODULAR_<wbr>HEADERS | 
  `synchronous` | If validation depends on other recently pushed pods, synchronize | FL_<wbr>POD_<wbr>PUSH_<wbr>SYNCHRONOUS | 
  `no_overwrite` | Disallow pushing that would overwrite an existing spec | FL_<wbr>POD_<wbr>PUSH_<wbr>NO_<wbr>OVERWRITE | 
  `local_only` | Does not perform the step of pushing REPO to its remote | FL_<wbr>POD_<wbr>PUSH_<wbr>LOCAL_<wbr>ONLY | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action pod_push
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run pod_push
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run pod_push parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/pod_push.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
