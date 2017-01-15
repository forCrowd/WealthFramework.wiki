var gulp = require('gulp'),
    git = require('gulp-git'),
	src = ['!node_modules/', './*'];

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["commit", "push"]);
});

gulp.task("commit", function (cb) {

    return new Promise(function (resolve, reject) {

        gulp.src(src)
            .pipe(git.add({ args: "-A" }))
            .pipe(git.commit("Updated"))
            .on("end", function () {
                console.log("pipe ended!");
                return cb();
            });

        console.log("test");

        resolve();
    });
});

gulp.task("push", function () {
    return git.push("origin", "master", function (error) {
        if (error) throw error;
    });
});
