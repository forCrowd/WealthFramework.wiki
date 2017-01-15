var gulp = require('gulp'),
    git = require('gulp-git'),
    Rx = require('rxjs/Rx'), // Try to use debounceTime or something and try to prevent saving immediately!
    src = ['!node_modules/', './*'];;

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["save"]);
});

gulp.task("save", function () {

    // Somehow git.add - "end" block gets called twice and mess things up!
    // This flag prevents the first call and second call runs without any issues / coni2k - 15 Dec. '17
    var firstCall = false;

    return gulp.src(src)
        .pipe(git.add({ args: "-A" }))
        .on("end", function () {

            if (!firstCall) {
                firstCall = true;
                return;
            }

            return gulp.src(src)
                .pipe(git.commit("Updated"))
                .on("end", function () {
                    return git.push("origin", "master", function (error) {
                        if (error) {
                            console.log("error", error);
                        };
                    });
                });
        });
});
