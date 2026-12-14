<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/appledoc.rb
-->

# appledoc


Generate Apple-like source code documentation from the source code




> Runs `appledoc [OPTIONS] <paths to source dirs or files>` for the project


appledoc ||
---|---
Supported platforms | ios, mac
Author | @alexmx



## Example {#examples}

```ruby
appledoc(
  project_name: "MyProjectName",
  project_company: "Company Name",
  input: [
    "MyProjectSources",
    "MyProjectSourceFile.h"
  ],
  ignore: [
    "ignore/path/1",
    "ignore/path/2"
  ],
  options: "--keep-intermediate-files --search-undocumented-doc",
  warnings: "--warn-missing-output-path --warn-missing-company-id"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `input` | Path(s) to source file directories or individual source files. Accepts a single path or an array of paths | FL_<wbr>APPLEDOC_<wbr>INPUT | 
  `output` | Output path | FL_<wbr>APPLEDOC_<wbr>OUTPUT | 
  `templates` | Template files path | FL_<wbr>APPLEDOC_<wbr>TEMPLATES | 
  `docset_install_path` | DocSet installation path | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>INSTALL_<wbr>PATH | 
  `include` | Include static doc(s) at path | FL_<wbr>APPLEDOC_<wbr>INCLUDE | 
  `ignore` | Ignore given path | FL_<wbr>APPLEDOC_<wbr>IGNORE | 
  `exclude_output` | Exclude given path from output | FL_<wbr>APPLEDOC_<wbr>EXCLUDE_<wbr>OUTPUT | 
  `index_desc` | File including main index description | FL_<wbr>APPLEDOC_<wbr>INDEX_<wbr>DESC | 
  `project_name` | Project name | FL_<wbr>APPLEDOC_<wbr>PROJECT_<wbr>NAME | 
  `project_version` | Project version | FL_<wbr>APPLEDOC_<wbr>PROJECT_<wbr>VERSION | 
  `project_company` | Project company | FL_<wbr>APPLEDOC_<wbr>PROJECT_<wbr>COMPANY | 
  `company_id` | Company UTI (i.e. reverse DNS name) | FL_<wbr>APPLEDOC_<wbr>COMPANY_<wbr>ID | 
  `create_html` | Create HTML | FL_<wbr>APPLEDOC_<wbr>CREATE_<wbr>HTML | `false`
  `create_docset` | Create documentation set | FL_<wbr>APPLEDOC_<wbr>CREATE_<wbr>DOCSET | `false`
  `install_docset` | Install documentation set to Xcode | FL_<wbr>APPLEDOC_<wbr>INSTALL_<wbr>DOCSET | `false`
  `publish_docset` | Prepare DocSet for publishing | FL_<wbr>APPLEDOC_<wbr>PUBLISH_<wbr>DOCSET | `false`
  `no_create_docset` | Create HTML and skip creating a DocSet | FL_<wbr>APPLEDOC_<wbr>NO_<wbr>CREATE_<wbr>DOCSET | `false`
  `html_anchors` | The html anchor format to use in DocSet HTML | FL_<wbr>APPLEDOC_<wbr>HTML_<wbr>ANCHORS | 
  `clean_output` | Remove contents of output path before starting | FL_<wbr>APPLEDOC_<wbr>CLEAN_<wbr>OUTPUT | `false`
  `docset_bundle_id` | DocSet bundle identifier | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>BUNDLE_<wbr>ID | 
  `docset_bundle_name` | DocSet bundle name | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>BUNDLE_<wbr>NAME | 
  `docset_desc` | DocSet description | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>DESC | 
  `docset_copyright` | DocSet copyright message | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>COPYRIGHT | 
  `docset_feed_name` | DocSet feed name | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>FEED_<wbr>NAME | 
  `docset_feed_url` | DocSet feed URL | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>FEED_<wbr>URL | 
  `docset_feed_formats` | DocSet feed formats. Separated by a comma [atom,xml] | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>FEED_<wbr>FORMATS | 
  `docset_package_url` | DocSet package (.xar) URL | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>PACKAGE_<wbr>URL | 
  `docset_fallback_url` | DocSet fallback URL | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>FALLBACK_<wbr>URL | 
  `docset_publisher_id` | DocSet publisher identifier | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>PUBLISHER_<wbr>ID | 
  `docset_publisher_name` | DocSet publisher name | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>PUBLISHER_<wbr>NAME | 
  `docset_min_xcode_version` | DocSet min. Xcode version | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>MIN_<wbr>XCODE_<wbr>VERSION | 
  `docset_platform_family` | DocSet platform family | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>PLATFORM_<wbr>FAMILY | 
  `docset_cert_issuer` | DocSet certificate issuer | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>CERT_<wbr>ISSUER | 
  `docset_cert_signer` | DocSet certificate signer | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>CERT_<wbr>SIGNER | 
  `docset_bundle_filename` | DocSet bundle filename | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>BUNDLE_<wbr>FILENAME | 
  `docset_atom_filename` | DocSet atom feed filename | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>ATOM_<wbr>FILENAME | 
  `docset_xml_filename` | DocSet xml feed filename | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>XML_<wbr>FILENAME | 
  `docset_package_filename` | DocSet package (.xar,.tgz) filename | FL_<wbr>APPLEDOC_<wbr>DOCSET_<wbr>PACKAGE_<wbr>FILENAME | 
  `options` | Documentation generation options | FL_<wbr>APPLEDOC_<wbr>OPTIONS | 
  `crossref_format` | Cross reference template regex | FL_<wbr>APPLEDOC_<wbr>OPTIONS_<wbr>CROSSREF_<wbr>FORMAT | 
  `exit_threshold` | Exit code threshold below which 0 is returned | FL_<wbr>APPLEDOC_<wbr>OPTIONS_<wbr>EXIT_<wbr>THRESHOLD | `2`
  `docs_section_title` | Title of the documentation section (defaults to "Programming Guides" | FL_<wbr>APPLEDOC_<wbr>OPTIONS_<wbr>DOCS_<wbr>SECTION_<wbr>TITLE | 
  `warnings` | Documentation generation warnings | FL_<wbr>APPLEDOC_<wbr>WARNINGS | 
  `logformat` | Log format [0-3] | FL_<wbr>APPLEDOC_<wbr>LOGFORMAT | 
  `verbose` | Log verbosity level [0-6,xcode] | FL_<wbr>APPLEDOC_<wbr>VERBOSE | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Lane Variables

Actions can communicate with each other using a shared hash `lane_context`, that can be accessed in other actions, plugins or your lanes: `lane_context[SharedValues:XYZ]`. The `appledoc` action generates the following Lane Variables:

SharedValue | Description 
------------|-------------
  `SharedValues::APPLEDOC_DOCUMENTATION_OUTPUT` | Documentation set output path

To get more information check the [Lanes documentation](https://docs.fastlane.tools/advanced/lanes/#lane-context).
<hr />


## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action appledoc
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run appledoc
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run appledoc parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/appledoc.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
