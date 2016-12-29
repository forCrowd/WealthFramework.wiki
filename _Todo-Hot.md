[[_Internal]]

twitter - looking for example

angel..

angular article?

twitter + github - update related libraries

***

send a pull request for OdataFix

create a stackoverflow q&a for systemjs

initializeAdapterInstance returns void, instead of the adapter's type.
Since the return type needs to be determined dynamically, it may not be something easy to fix, but wanted to report it.
and if possible I'd like to help?

forCrowd labs breeze?
breezeinitializeAdapterInstance solution
http://stackoverflow.com/questions/23379198/procedure-for-generating-d-ts-from-js-file

* breeze
 * core.extend! + breeze multiple define case! - stackoverflow
 * breeze getRoutePrefix PR!

***

./dev-settings - systemjs will override...

<%--<html xmlns="http://www.w3.org/1999/xhtml">--%>

* if the error happens to early, it cant display toaster!
this.logger.logError("Something went wrong, please try again later!", undefined, true);

* .html - cache busting didn't work

* chart has an issue, seek & destroy!

* angular error-handler - don't send 500 error messages back to server?

* app_data? live error notification emails?

* sourcemaps don't work again?

* Do we need Visual Studio's sourcemap generation, probably not?

* remove comments from minified files?

* angular candeactivate issue is fixed?

***

* gulp src - ignore read?

* merge lib.js + app.js?

* ng2Client optimization
 * tree shaking? http://blog.mgechev.com/2016/06/26/tree-shaking-angular2-production-build-rollup-javascript/
 * aot?
 * https://github.com/AngularClass/angular2-bootloader

* don't let external to spill?
 * merge import { ToasterConfig } from "angular2-toaster"; + logger.service?
 * merge import { Angulartics2GoogleAnalytics } from "angulartics2"; + google anal service

 * Loading - https://www.bennadel.com/blog/3105-creating-a-pre-bootstrap-loading-screen-in-angular-2-rc-1.htm

* gulp publish tasks - try to keep modifiedon attribute the same with original file - without this, filezilla is always trying to overwrite publish with test & prod!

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

* mention admin + sample users in getting started..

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
