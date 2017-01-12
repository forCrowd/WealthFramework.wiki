[[_Internal]]

systemjs es2015 didnt work - module is undefined and __moduleName doesnt work
go back to commonjs and moduleId = module.id
take a note and if you can find a better approach later on, apply..

app-dev again app\dev?
main-aot.ts doesn't get compiled with tsconfig-aot, why?

continue with
1. __moduleName explanation? window.aot explanation?
2. gulp has to merge 3 tasks + ngc + tsc + rollup
3. optimize rollup process - understand all items - rxjs commonjs ?!?!
if it's not in commonjs block, does it add without shaking the tree? test it!

***

data.js last one?
import "datajs";
import "breeze.ajax.angular";
import "breeze.dataService.odata";
import "breeze.modelLibrary.backingStore";
import "breeze.uriBuilder.odata";

https://johnpapa.net/es5-es2015-typescript/

crazy circular dependency - chart config + item!

is it possbile to use "es2015" in tsconfig.json (currently it fails after AOT + rollup -> Uncaught ReferenceError: module is not defined)

https://kangax.github.io/compat-table/es5/

rollup.js - pull request?

	[00:09:23] TypeError: Cannot read property 'specifier' of undefined
		at D:\Development\Projects\GitHub\coni2k\WealthEconomy\ng2Client\node_modules\rollup\dist\rollup.js:9557:47

"start": "tsc && concurrently \"tsc -w\" \"lite-server\" ",

* check this - systemjs.config.js systemjs-plugin-traceur

* rollup article
http://blog.mgechev.com/2016/06/26/tree-shaking-angular2-production-build-rollup-javascript/
https://medium.com/@jonnysamps/angular-2-bundling-with-rollup-4738d0148a2c#.qh5q024mu
https://medium.com/@richavyas/aha-moments-from-ngconf-2016-part-1-angular-2-0-compile-cycle-6f462f68632e#.775d52cnm
https://www.codementor.io/stevebelovarich/tutorials/use-rollup-to-build-angular-2-web-apps-du1089cq5

jspm vs systemjs builder?

https://github.com/angular/angular-cli
https://github.com/angular/angular-cli/issues/1941

---
angular-cli works, but what to do with it?

angular "aot + rollup" works, "aot only" doesn't work?

should i try to use "aot + rollup" on wealth? or try to figure out cli?

---

compile-typescript doesn't work ?!?!?!

/* A lightweight version of app-module, for quick debugging.
 * just UPDATE !!! replace main.ts file to point to this module.
 * coni2k - 05 Jan. '17
*/

* mention admin + sample users in getting started..

* npm install - scripts - gulp default!

rollup environment settings..

rollup tree-shaking test?! with json file? tree shaking only works with es

---
				OKAY, MAYBE THE TEST.JS IS NOT GOOD - SO TRY A SIMPLE TYPESCRIPT + MODULE ES6 OUTPUT AND COMPARE WITH THE TEST.JS AND SEE ?!!?!?!?

				SYSTEMJS BUILDER FILES WERE MODIFIED! undo those changes!
				
				
				try to make systemjs builder + rollup to work - or directly rollup?
				
				
***

twitter - looking for example

angular 2 upgrade article?

article for ng2 sourcemaps?

profile pictures!

***

aot notes - commonjs to es2015?

* test npm packages with latest node?!

* test this next time
* Sync forked master with forCrowd/master
 * git fetch forCrowd
 * git merge forCrowd/master
 * git push origin master

* at the end of 66.3 - don't forget to merge with forcrowd/master!

* gulpfile - version issue?!

* .html - cache busting didn't work

* ng2Client optimization
aot?
https://angular.io/docs/ts/latest/cookbook/aot-compiler.html
tree shaking? - rollup?
https://github.com/rollup/rollup

http://blog.angular-university.io/how-to-run-angular-2-in-production-today/
http://blog.mgechev.com/2016/06/26/tree-shaking-angular2-production-build-rollup-javascript/
https://github.com/AngularClass/angular2-bootloader

***

* merge lib.js + app.js?

* Loading - https://www.bennadel.com/blog/3105-creating-a-pre-bootstrap-loading-screen-in-angular-2-rc-1.htm

* gulp publish tasks - try to keep modifiedon attribute the same with original file - without this, filezilla is always trying to overwrite publish with test & prod!
https://www.npmjs.com/package/gulp-changed

* breezejs DeletedKeys  
 * http://breeze.github.io/doc-js/server-dataserviceadapter.html#a-successful-saveresult
 * http://breeze.github.io/doc-js/saving-changes.html#the-save-response

* typescript Object Rest & Spread - can be used in manager page?

* show info box display at the top, even it's scrolled down?

* try to remove resource-pool-viewer

* anonymous -> guest?

* username - prevent fixed (_system + all physical files folders?)
* changeUserName doesn't update datacontext's fetchedUsers array!

* fielddatatype updated events?
element field - datatype & indexenabled events - move these logic to manage+save (update) elementfield
it's difficult to handle like this and also it should make these changes, after "save" operation, not during the edit mode
however, now we don't know whether it's really changed? can we use entityAspect?

* multiple ngForm in manage.html?

* separate modules + routers

* check temphire for entity navigation prop usage with typescript? + https://github.com/Breeze/breeze.tooling

* window.location usage and similar exceptions?

* data-z-validate - is gone for now - replace with a manual..?
[ngClass]="{ 'has-error': elementField.entityAspect.getValidationErrors('Name').length > 0 }"
sample: 'Name' is required!

---
Canload + async routes
https://angular.io/docs/ts/latest/guide/router.html
	
routerstate

// Navigate with relative link
this.router.navigate([crisis.id], { relativeTo: this.route });
  
[routerLinkActiveOptions]="{ exact: true }" ?

component-less route
canActivateChild

navigationExtras? + preserveQueryParams + preserveFragment?

AsyncPipe? | The impure AsyncPipe

animation - first-timers-only?

ActivatedRoute - instead of window.location? nooo...

always use click, not routerlink - always navigate through click?
components should not use activedroute etc. they should always get params through router? or parent component?

----
dataContext.resolveCurrentUser() method should always be called before related functions in dataContext + resource-pool-service
currently they store this in local variable, but actually it's not CERTAIN that this local variable will have its value before related functions (like getResourcePoolExpanded)
in order to avoid this, either always pass user as parameter to these functions, or find a way to initialize services after resolveCurrentUser() function?
at the moment, probably there is not going to be a problem, since in routing.ts, all views use CurrentUserResolve class to call resolveCurrentUser method, so these two services local variables will their value on time (but still not CERTAIN)

***

* contributors page - mission2 - Reviewed on + sync.
let them create a new cmrp, through client, webapi, sql-server?

* package.json  
create a custom script for fonts and settings with "scripts"
https://docs.npmjs.com/misc/scripts

* tsconfig.json - "./lib" ?

* smartasp.net - .net core? - core works!  
continue with ngclientcore + webapicore?

* open/public intel service

* jasmine tests?  
https://blogs.msdn.microsoft.com/premier_developer/2016/12/28/unit-testing-using-typescript-mocha-chai-sinon-and-karma/  

* package.json - dependencies vs devDependencies - if ngClient will become a package, which packages are necessary to use it, put them in 'dep', which ones are required to for dev, put them in 'dev'.

* 360 reasons to destroy passwords - https://t.co/BHdHwjfSfR

* expand('User' - brings all user info ?!?!? http://stackoverflow.com/questions/10781309/asp-net-mvc-4-webapi-manually-handle-odata-queries http://stackoverflow.com/questions/33126251/webapi-odata-pre-filtering-expand-queries

* UseFixedValue doesn't work at all! fix it! also check resourcePool.UseFixedResourcePoolRate case!

* number of sales fix - item.numberOfSales / element.numberOfSales - Total Cost Index

* Low sales vs high sale case - is this correct?

Org1 price 100 sales 5  
Org2 price 150 sales 100  
Org3 price 200 sales 100  
Org4 price 300 sales 5  
still Org1 gets the most?  
