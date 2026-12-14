<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/sonar.rb
-->

# sonar


Invokes sonar-scanner to programmatically run SonarQube analysis




> See [http://docs.sonarqube.org/display/SCAN/Analyzing+with+SonarQube+Scanner](http://docs.sonarqube.org/display/SCAN/Analyzing+with+SonarQube+Scanner) for details.<br>It can process unit test results if formatted as junit report as shown in [xctest](https://docs.fastlane.tools/actions/xctest/) action. It can also integrate coverage reports in Cobertura format, which can be transformed into by the [slather](https://docs.fastlane.tools/actions/slather/) action.


sonar ||
---|---
Supported platforms | ios, android, mac
Author | @c_gretzki
Returns | The exit code of the sonar-scanner binary



## Examples {#examples}

```ruby
sonar(
  project_key: "name.gretzki.awesomeApp",
  project_version: "1.0",
  project_name: "iOS - AwesomeApp",
  sources_path: File.expand_path("../AwesomeApp")
)
```

```ruby
sonar(
  project_key: "name.gretzki.awesomeApp",
  project_version: "1.0",
  project_name: "iOS - AwesomeApp",
  sources_path: File.expand_path("../AwesomeApp"),
  sonar_organization: "myOrg",
  sonar_token: "123456abcdef",
  sonar_url: "https://sonarcloud.io"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `project_configuration_path` | The path to your sonar project configuration file; defaults to `sonar-project.properties` | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PROPERTIES_<wbr>PATH | 
  `project_key` | The key sonar uses to identify the project, e.g. `name.gretzki.awesomeApp`. Must either be specified here or inside the sonar project configuration file | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PROJECT_<wbr>KEY | 
  `project_name` | The name of the project that gets displayed on the sonar report page. Must either be specified here or inside the sonar project configuration file | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PROJECT_<wbr>NAME | 
  `project_version` | The project's version that gets displayed on the sonar report page. Must either be specified here or inside the sonar project configuration file | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PROJECT_<wbr>VERSION | 
  `sources_path` | Comma-separated paths to directories containing source files. Must either be specified here or inside the sonar project configuration file | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>SOURCES_<wbr>PATH | 
  `exclusions` | Comma-separated paths to directories to be excluded from the analysis | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>EXCLUSIONS | 
  `project_language` | Language key, e.g. objc | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PROJECT_<wbr>LANGUAGE | 
  `source_encoding` | Used encoding of source files, e.g., UTF-8 | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>SOURCE_<wbr>ENCODING | 
  `sonar_runner_args` | Pass additional arguments to sonar-scanner. Be sure to provide the arguments with a leading `-D` e.g. FL_SONAR_RUNNER_ARGS="-Dsonar.verbose=true" | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>ARGS | 
  `sonar_login` | **DEPRECATED!** Login and password were deprecated in favor of login token. See https://community.sonarsource.com/t/deprecating-sonar-login-and-sonar-password-in-favor-of-sonar-token/95829 for more details - Pass the Sonar Login Token (e.g: xxxxxxprivate_token_XXXXbXX7e) | FL_<wbr>SONAR_<wbr>LOGIN | 
  `sonar_token` | Pass the Sonar Token (e.g: xxxxxxprivate_token_XXXXbXX7e) | FL_<wbr>SONAR_<wbr>TOKEN | 
  `sonar_url` | Pass the url of the Sonar server | FL_<wbr>SONAR_<wbr>URL | 
  `sonar_organization` | Key of the organization on SonarCloud | FL_<wbr>SONAR_<wbr>ORGANIZATION | 
  `branch_name` | Pass the branch name which is getting scanned | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>BRANCH_<wbr>NAME | 
  `pull_request_branch` | The name of the branch that contains the changes to be merged | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PULL_<wbr>REQUEST_<wbr>BRANCH | 
  `pull_request_base` | The long-lived branch into which the PR will be merged | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PULL_<wbr>REQUEST_<wbr>BASE | 
  `pull_request_key` | Unique identifier of your PR. Must correspond to the key of the PR in GitHub or TFS | FL_<wbr>SONAR_<wbr>RUNNER_<wbr>PULL_<wbr>REQUEST_<wbr>KEY | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action sonar
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run sonar
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run sonar parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/sonar.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
