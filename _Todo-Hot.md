[[_Internal]]

* ts debugging + sourcemaps - js -> app.min.js.map | ts -> app.js.map?

* gitignore - new ts files - /ts/app.js - d.ts files?

* appSettings.js is still js?

* jasmine tests?  

* breeze.d.ts -> adapter interface

* _all.ts file?  

* resharper license is okay  

* gulpfile.js + tsconfig.json https://www.typescriptlang.org/docs/handbook/gulp.html  

* what to do with libs have no d.ts?  

* ts generics - https://www.typescriptlang.org/docs/handbook/generics.html  

* tsconfig

"noImplicitAny": false,  
"noEmitOnError": true,  
https://www.typescriptlang.org/docs/handbook/compiler-options.html

* registrations

inside or outside of module? difference?

this works but only after defining controllers  
//angular.module('main').controller(Controllers);  
angular.module("tsAngularApp", []).controller(TypeScriptAndAngular.Controllers).directive(TypeScriptAndAngular.Directives);}  

* tsd
does tsd auto download?  
npm install tsd  
tsd init  
tsd install angular --save  

typescriptApp.d.ts  
gen-ts-refs: Adds all of your TypeScript file paths into a file named typescriptApp.d.ts. This file will be used to support code help in some editors as well as aid with compilation of TypeScript files.  
ts-lint: Runs a “linting” task to ensure that your code follows specific guidelines defined in the tsline.js file.

http://weblogs.asp.net/dwahlin/creating-a-typescript-workflow-with-gulp  

The http://definitelytyped.org site provides a Node.js module named tsd that can be used to install TypeScript type definition files that are used to provide enhanced code help in various editors. Install the tsd module globally by running the following command:  

npm install tsd@next -g  

Run the following command:  
 
tsd init  

Open the tsd.json file that is generated in the root of typescriptDemo and change the following properties to include “tools” in the path as shown next:  

"path": "tools/typings",  
"bundle": "tools/typings/tsd.d.ts"

Let’s use tsd to install a TypeScript definition file for Angular (an angular.d.ts file) and update the tsd.json file with the Angular file details as well. Run the following command:

* links

* http://blog.belatrixsf.com/component-based-development-with-angular-and-typescript/
* https://www.typescriptlang.org/docs/handbook/classes.html
* http://thisthattechnology.blogspot.nl/2014/04/beginner-angular-typescript-scope-vs.html
* http://almerosteyn.com/2016/02/angular15-component-typescript
* https://kwilson.io/blog/writing-cleaner-angularjs-with-typescript-and-controlleras/
* https://www.npmjs.com/package/gulp-typescript
* https://hstefanski.wordpress.com/2015/07/22/converting-an-angular-app-to-typescript/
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
