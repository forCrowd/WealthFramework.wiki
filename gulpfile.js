var gulp = require('gulp'),
    git = require('gulp-git'),
    Observable = require("rxjs/Observable").Observable
    timer = require("rxjs/add/observable/timer"),
    Rx = require('rxjs/Rx'),
	src = ['!node_modules/', './*'];;

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["commit", "push"]);
});

gulp.task("commit", function (cb) {

    var flag = false;

    return gulp.src(src)
        .pipe(git.add({ args: "-A" }))
                .on("end", function () {
                    console.log("add pipe ended!");
                })
        .pipe(git.commit("Updated"))
        .on("end", function () {

            if (!flag) {
                flag = true;
                console.log("flagged!");
                return cb();
            }

            console.log("commit pipe ended!");

            Rx.Observable.timer(1000).subscribe(function () {

                console.log("about to..");

                return git.push("origin", "master", function (error) {

                    console.log("push pipe ended!");

                    if (error) {
                        console.log("error", error);
                    };
                });
            });
        });

    console.log("test");

    //    resolve();
    //});
});

gulp.task("push", function () {
    return git.push("origin", "master", function (error) {
        if (error) throw error;
    });
});
