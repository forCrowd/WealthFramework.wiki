/* Common varibles */

var gulp = require('gulp'),
    git = require('gulp-git');

// common
var allFiles = "./**/*";

/* Tasks */

// default
gulp.task("default", ["watch-save"]);

// watch and save changes
gulp.task("watch-save", function () {
    gulp.watch(allFiles, ["add", "commit", "push"]);
});

/* Private methods */

//var src = [allFiles, "!./node_modules/**/*"];
//var src = [allFiles, "!./node_modules/*"];
var src = ['!node_modules/', './*'];
 
// Run git add 
// src is the file(s) to add (or ./*) 
gulp.task("add", function(){
  return gulp.src(src)
    .pipe(git.add({args: "-A"}));
});
  
// Run git commit 
// src are the files to commit (or ./*) 
gulp.task('commit', function(){
  return gulp.src(src)
    .pipe(git.commit('Updated'));
});

// Run git push 
// remote is the remote repo 
// branch is the remote branch to push to 
gulp.task('push', function(){
  git.push('origin', 'master', function (err) {
    if (err) throw err;
  });
});
 
// Run git push with options 
// branch is the remote branch to push to 
gulp.task('push', function(){
  git.push('origin', 'master', {args: " -f"}, function (err) {
    if (err) throw err;
  });
});
 
// Run git push with multiple branches and tags 
gulp.task('push', function(){
  git.push('origin', ['master', 'develop'], {args: " --tags"}, function (err) {
    if (err) throw err;
  });
});

function build(environment, runPublish) {
    return bundle(environment).then(function () {
        return minify(environment).then(function () {
            if (runPublish) {
                return publish(environment).catch(promiseErrorHandler);
            }
        }).catch(promiseErrorHandler);
    }).catch(promiseErrorHandler);
}

function bundle(environment) {

    var rollup = require("rollup"),
        alias = require("rollup-plugin-alias"),
        commonjs = require("rollup-plugin-commonjs"),
        nodeResolve = require("rollup-plugin-node-resolve"),
        path = require("path"),
        environmentSettingsAlias = environment === "local" ? "local-settings.js" : environment === "test" ? "test-settings.js" : "production-settings.js";

    return rollup.rollup({
        entry: "./app/main-aot.js",
        plugins: [
            alias({
                "breeze-client": path.resolve(__dirname, "node_modules", "breeze-client/breeze.base.debug.js"),
                "breeze.ajax.angular": path.resolve(__dirname, "node_modules", "breeze-client/breeze.ajax.angular.js"),
                "breeze.dataService.odata": path.resolve(__dirname, "node_modules", "breeze-client/breeze.dataService.odata.js"),
                "breeze.modelLibrary.backingStore": path.resolve(__dirname, "node_modules", "breeze-client/breeze.modelLibrary.backingStore.js"),
                "breeze.uriBuilder.odata": path.resolve(__dirname, "node_modules", "breeze-client/breeze.uriBuilder.odata.js"),
                "environment-settings": path.resolve(__dirname, "app", "settings", environmentSettingsAlias),
                "highcharts": path.resolve(__dirname, "node_modules", "highcharts/highcharts.src.js")
            }),
          commonjs({
              namedExports: {
                  "node_modules/breeze-client/breeze.base.debug.js": [
                      "config",
                      "EntityManager",
                      "EntityState",
                      "EntityQuery",
                      "FetchStrategy",
                      "Predicate"
                  ],
                  "node_modules/angulartics2/dist/index.js": [
                      "Angulartics2GoogleAnalytics"
                  ],
                  "node_modules/angular2-highcharts/index.js": [
                      "ChartModule"
                  ]
              }
          }),
          nodeResolve({ jsnext: true, module: true })
        ],
    })
      .then(function (bundle) {
          return bundle.write({
              format: "iife",
              moduleName: "app",
              dest: appJsPath
          });
      });
};

// Copies '/app/settings/setup/environment-settings.ts' file to its parent folder as the given environment
function copyEnvironmentSettings(environment, callback) {

    var setupSettings = "environment-settings.ts",
        environmentSettings = environment + "-settings.ts";

    // Checks whether the file(s) already being copied
    return fs.stat(settingsRoot + "/" + environmentSettings, function (err) {

        // If there is no error, it means file is already there. No need to copy from setup, move along!
        if (err === null) {
            return callback();
        }

        var rename = require("gulp-rename");
        var setupSettingsPath = settingsRoot + "/setup/" + setupSettings;

        return gulp.src(setupSettingsPath)
            .pipe(rename(environmentSettings))
            .pipe(gulp.dest(settingsRoot))
            .on("end", callback);
    });
}

// Todo Try to move this to an xml file and read it from there? / coni2k - 25 Dec. '16
function getWebConfigHttpsBlock(environment) {
    return environment !== "prod"
        ? ""
        : "" + "\r\n"
        + "                <rule name=\"Redirect to https\" stopProcessing=\"true\" enabled=\"true\">" + "\r\n"
        + "                    <match url=\"(.*)\" />" + "\r\n"
        + "                    <conditions>" + "\r\n"
        + "                        <add input=\"{HTTPS}\" pattern=\"off\" ignoreCase=\"true\" />" + "\r\n"
        + "                    </conditions>" + "\r\n"
        + "                    <action type=\"Redirect\" url=\"https://{HTTP_HOST}{REQUEST_URI}\" redirectType=\"Temporary\" appendQueryString=\"false\" />" + "\r\n"
        + "                </rule>";
}

function minify(environment) {

    return new Promise(function (resolve, reject) {

        var sourcemaps = require("gulp-sourcemaps"),
            uglify = require("gulp-uglify"),
            appMinJsSrc = libJsSrc.slice();

        appMinJsSrc.push(appJsPath);

        gulp.src(appMinJsSrc)
                .pipe(sourcemaps.init())
                .pipe(concat("app.min.js", { newLine: "\r\n" }))
                .pipe(uglify())
                .on("error", reject)
                .pipe(sourcemaps.write("./", { sourceRoot: appRoot.substring(1) }))
                .pipe(gulp.dest(appRoot))
                .on("end", resolve);
    });
};

function promiseErrorHandler(error) {
    console.log(error);
}

// Copy publish files to "publish" folder
function publish(environment) {

    return new Promise(function (resolve, reject) {

        var publishDest = "./publish";

        var publishSrc = [
            "./app/fonts/**/*",
            "./app/css/app.min.css",
            "./app/images/**/*",
            "./app/app.min.js",
            "./app/app.min.js.map",
            "./favicon.ico",
            "./robots.txt",
            "./default.aspx",
            "./Web.config"
        ];

        // delete existing
        var del = require("del");
        return del([publishDest])
            .then(function () {

                // Get application version
                var version = require("./app/settings/settings").Settings.version;

                // html-replace
                var htmlreplace = require("gulp-html-replace");

                return gulp.src(publishSrc, { base: "./" })
                    .on("error", reject)
                    .pipe(gulp.dest(publishDest))
                    .on("end", function () {

                        var defaultAspx = publishDest + "/default.aspx";
                        var webConfig = publishDest + "/Web.config";

                        return gulp.src([defaultAspx, webConfig])
                            .pipe(htmlreplace({
                                "publish-default-aspx": "/app/app.min.js?v=" + version,
                                "publish-web-config-prod": getWebConfigHttpsBlock(environment)
                            }))
                            .on("error", reject)
                            .pipe(gulp.dest(publishDest))
                            .on("end", resolve);
                    });
            });
    });
}

function taskErrorHandler(error) {
    console.log(error);
    this.emit("end");
}

// Visual Studio Reporter for gulp-typescript
function visualStudioReporter() {

    var gutil = require("gutil");

    return {
        error: function (error) {
            gutil.log("Typescript: error", error.message);
        },
        finish: typescript.reporter.defaultReporter().finish
    };
}
