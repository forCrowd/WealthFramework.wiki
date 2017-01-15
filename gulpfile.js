/* Common varibles */

var gulp = require('gulp'),
    git = require('gulp-git'),
	src = ['!node_modules/', './*'];

gulp.task("default", ["watch-save"]);

gulp.task("watch-save", function () {
    gulp.watch(src, ["save"]);
});

gulp.task("save", function(){
  
  gulp.src(src)
    .pipe(git.add({args: "-A"}))
	.pipe(git.commit("Updated"));
	
	return git.push("origin", "master", function(error) {
		if (error) throw error;
		console.log("finito!");
	});
});
  
gulp.task('commit', function(){
  return gulp.src(src)
    .pipe(git.commit('Updated'));
});

gulp.task('push', function(){
  git.push('origin', 'master', function (err) {
    if (err) throw err;
  });
});
