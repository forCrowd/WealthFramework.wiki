[[_Internal]]

* ng serve --hmr - additional code?

---
* asp-prerender-module - asp.net serverside rendering
* webpack
 * middleware integration
 * hmr - hot module replacement
 * better builds?
http://angularfirst.com/
https://code.msdn.microsoft.com/ASPNET-Core-Template-Pack-71bcde34
https://social.technet.microsoft.com/wiki/contents/articles/36944.asp-net-core-angular2-shopping-cart-using-web-api-and-ef-1-0-1.aspx
http://blog.stevensanderson.com/2016/10/04/angular2-template-for-visual-studio/

* vs2017 blank + wealth
 * systemjs version OK
 * min with aot + rollup OK
 * build + publish to live - OK
 
* merge core-publish + publish processes + folders!

* web.config - angular routes doesn't work?

---

* unit tests

* webapi
powershell.exe -ExecutionPolicy Unrestricted -file "$(SolutionDir)SolutionItems\Scripts\Build\WebApiWarmUp.ps1"
<SolutionDir Condition="$(SolutionDir) == '' Or $(SolutionDir) == '*Undefined*'">..\</SolutionDir>

***
**ERROR**

During Build operation, in Output - Build window;  
File (SolutionDir)\SolutionItems\Scripts\Build\WarmUp.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at http://go.microsoft.com/fwlink/?LinkID=135170.  
      + CategoryInfo          : SecurityError: (:) [], ParentContainsErrorRecord  
     Exception  
      + FullyQualifiedErrorId : UnauthorizedAccess

**SOLUTION**  
Run "Windows Powershell" and set the execution policy by typing this into the window:  
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

* solutionitem.cs

* contributors page - mission2 - Reviewed on + sync.
let them create a new cmrp, through client, webapi, sql-server?

* filters for manager screen!

* [disabled]="addPasswordForm.form.invalid - resourcepoolmanager + create doesnt have this?

* UseFixedValue doesn't work at all! fix it! also check resourcePool.UseFixedResourcePoolRate case!

* Number of sales fix - item.numberOfSales / element.numberOfSales - Total Cost Index

* Low sales vs high sale case - is this correct?

Org1 price 100 sales 5  
Org2 price 150 sales 100  
Org3 price 200 sales 100  
Org4 price 300 sales 5  
still Org1 gets the most?  
