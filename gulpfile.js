var gulp = require('gulp'),
    git = require('gulp-git'),
	src = ['!node_modules/', './*'];

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["push"]);
});

gulp.task("commit", function(){  
  return gulp.src(src)
    .pipe(git.add({args: "-A"}))
	.pipe(git.commit("Updated"));
});

gulp.task("push", ["commit"], function () {
	return git.push("origin", "master", function(error) {
		if (error) throw error;
		console.log("finito!");
	});
});
