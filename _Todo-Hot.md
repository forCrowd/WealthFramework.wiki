[[_Internal]]

* contributors page - mission2 - Reviewed on

* forcrowd.org - tax + kvk no

* https://github.com/grafana/grafana

* default -> home? layout?

angular1 ve angular2 ayni anda import edilemiyor?
upgradeadapter eklendim mi, patliyor alet?

calisan ornek bulabilecen mi?
yoksa uygulamayi direk ng2ye upgrade etmeye mi calismali?

* it takes time to finish gulp actions, should it be mentioned in getting started?

* package.json  
scripts - custom script for fonts?  
https://docs.npmjs.com/misc/scripts

* ABOUT MERGE REQUESTS - IF THERE ARE SOME CHANGES NEED TO BE DONE, DO THEM AND THEN MERGE - PR WILL NOT BE MERGED, NEEDS TO BE CLOSED MANUALLY, WHICH IS SORT OF INVALID STATE BUT CURRENTLY THIS IS THE EASIEST WAY?

* THIS IS AFTER PUBLISH, SYNC PUBLISH WITH MASTER
 * git checkout master  
 * git pull  
 * git checkout dev  
 * git merge master  
 * ...
 * git checkout master  
 * git merge dev  
 * git push origin master  

http://stackoverflow.com/questions/16329776/how-to-keep-a-git-branch-in-sync-with-master

* tsconfig.json - "./lib" ?

* smartasp.net - .net core? - core works!  
continue with ngclientcore + webapicore?

* open/public intel service

---

* jasmine tests?  

* _all.ts file?  

* registrations

inside or outside of module? difference?

this works but only after defining controllers  
//angular.module('main').controller(Controllers);  
angular.module("tsAngularApp", []).controller(TypeScriptAndAngular.Controllers).directive(TypeScriptAndAngular.Directives);}  

* links

* https://kwilson.io/blog/writing-cleaner-angularjs-with-typescript-and-controlleras/

* http://blog.scottlogic.com/2014/08/26/StrongTypingWithAngularJS.html
* https://www.typescriptlang.org/docs/handbook/asp-net-4.html
* https://code.visualstudio.com/Docs/languages/typescript
* http://www.dotnetcurry.com/angularjs/1016/angularjs-typescript-single-page-apps-spa
* http://www.developerhandbook.com/typescript/writing-angularjs-1-x-with-typescript/
* https://github.com/tastejs/todomvc/tree/gh-pages/examples/typescript-angular
* http://weblogs.asp.net/dwahlin/creating-a-typescript-workflow-with-gulp
* https://johnpapa.net/typescriptpost4/

***

resourcePoolEditor.js -> controller, controllerAs?  

***

package.json - dependencies vs devDependencies - if ngClient will become a package, which packages are necessary to use it, put them in 'dep', which ones are required to for dev, put them in 'dev'.

Bug: Cannot read property 'userInteracted' of undefined at userInteracted https://wealth.forcrowd.org/_system/js/app/controllers/content/PriorityIndexController.js:33:0  
Is this happening because of timeout?

Bug: <error errorId="e41b18be-3a35-498b-973d-f2e14b90c30d" application="/LM/W3SVC/1026774205/ROOT" host="WIN5129" type="System.Security.SecurityException" message="Unauthenticated access" source="forCrowd.WealthEconomy.BusinessObjects" detail="System.Web.HttpUnhandledException (0x80004005): Exception of type 'System.Web.HttpUnhandledException' was thrown. ---> System.Reflection.TargetInvocationException: Exception has been thrown by the target of an invocation. ---> System.Security.SecurityException: Unauthenticated access
 at forCrowd.WealthEconomy.BusinessObjects.UserQueryVisitor.Visit(DbScanExpression expression) in D:\Development\Projects\GitHub\forCrowd\WealthEconomy\BusinessObjects\UserQueryVisitor.cs:line 28
 at System.Data.Entity.Core.Common.CommandTrees.DbScanExpression.Accept[TResultType](DbExpressionVisitor`1 visitor)

360 reasons to destroy passwords - https://t.co/BHdHwjfSfR

expand('User' - brings all user info ?!?!? http://stackoverflow.com/questions/10781309/asp-net-mvc-4-webapi-manually-handle-odata-queries http://stackoverflow.com/questions/33126251/webapi-odata-pre-filtering-expand-queries

UseFixedValue doesn't work at all! fix it! also check resourcePool.UseFixedResourcePoolRate case!

number of sales fix - item.numberOfSales / element.numberOfSales - Total Cost Index

Low sales vs high sale case - is this correct?

Org1 price 100 sales 5  
Org2 price 150 sales 100  
Org3 price 200 sales 100  
Org4 price 300 sales 5  
still Org1 gets the most?  
