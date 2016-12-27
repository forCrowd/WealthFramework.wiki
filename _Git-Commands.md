[[_Internal]]

* Pull Request - Review
 * git checkout coni2k-master -b
 * git pull https://github.com/coni2k/WealthEconomy.git ?
 * [Resolve conflicts]
 * git checkout publish
 * git merge --no-ff coni2k-master ?
 * git push origin publish

* After publish operation, merge "publish" into "master"
 * git checkout master
 * git merge publish
 * git push origin master
 
* Sync forked master with forCrowd/master
 * git checkout "forCrowd/master"
 * git pull
 * git checkout master
 * git merge "forCrowd/master"
 * git push origin master
 * [Continue with your new work]
