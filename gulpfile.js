var gulp = require('gulp'),
    git = require('gulp-git'),
    Rx = require('rxjs/Rx'),
    src = ['!node_modules/', './*'];;

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["save"]);
});

gulp.task("save", function () {

    var flag = false;

    console.log("savin..");

    return gulp.src(src)
        .pipe(git.add({ args: "-A" }))
                .on("end", function () {
                    console.log("add pipe ended!");

                    if (!flag) {
                        flag = true;
                        console.log("flagged!");
                        return;
                    }

                    return gulp.src(src)
                        .pipe(git.commit("Updated"))
                        .on("end", function () {

                            console.log("commit pipe ended!");

                            return git.push("origin", "master", function (error) {
                                console.log("push pipe ended !");

                                if (error) {
                                    console.log("error", error);
                                };
                            });
                        });
                });
});
