[[_Internal]]

COMPUTED FIELDS
* conflict case: server is keep updating entities with computed fields, but if the client has also some changes - either create a separate entity for computed fields, or introduce signalr to update client immediately to minimize the risk
* web worker with admin token + signalr
* scan method: Order by modified on + iterate until date is smaller than last scan date

* admin+sample - live db haspassword update - why?

+++

localStorage - ("guestUserName") - doesnt get deleted at the right time?

account controller rowversion checks?!

nameof() + string interpolation?

---

BUSINESS + DATA LAYERS!

alllive + allliveincluding

resourcepoolrepository can be removed, if you push lil' bit more?
and then unitofworks classes?

new wealtheconomycontext is probably wrong! and now resourcepoolmanager is the same!
all should be done through owin.get<set> set?

resourcepoolmanager vs iresourcepoolmanager - check everywhere!

repositories to dbsets?

// TODO Later!
//// Managers
//app.Use(
//    (context, next) =>
//    {
//        context.Set(nameof(ResourcePoolManager), ResourcePoolManager.Create());
//        return next.Invoke();
//    });

+++

https://marketplace.visualstudio.com/items?itemName=adentum.QuickApp-ASPNETCoreAngularXProjectTemplate

https://github.com/ossfriendly/open-source-sponsors

https://github.com/ - wiki edits?

account controller - instead of returning updatedUser - let the client request new user? - is this possible?

improve singleusetoken - try to login immediately but then what and how to return (external login)
https://stackoverflow.com/questions/31081190/granting-access-token-manually-mvc-web-api

also probably these singleusetoken fields needs to be cleaned? - LIVE
select SingleUseToken, * from [user] order by CreatedOn desc

query cache!

breezejs - 404 return status 0? - also error object?`

remove datetime + integer + boolean data types!

remove resource pool rate!
ratingcount - dont forget to update this one!

user resource pool rate -> resource pool total -> resource pool others'? and others

try to move resourcepoolrepository - create sample cmrp to front-end?

breezejs is using overwrites changes - try to introduce something like "merge unchanged properties"!

exceptions - parse sourcemap doesn't work again?

UI - if the action is about navigating to a new page, then it should be a "link", otherwise "button"
right now everything is a button????? hangi dallama yapti lan bunu bole?!?!?!?

All + alllive + allliveincluding -> getAll(boolean: filterDeleted, includeproperties)

two resourcepoolcontroller?

swagger - THIS IS GOOD AND EASY TO INSTALL BUT DOESNT COVER WITH ODATA V3?

resourcepoolapicontroller - resourcepoolmanager dispose?

ResourcePoolManager.AllLive.SingleOrDefaultAsync(item => item.Id == key); vb. - findliveasync?!5

ng build -prod -sm -> web.config? -> http to https ??!?!?!

live records? userlementfieldset + userelementcellset
        public IEnumerable<Element> ElementSetLive
        {
            get
            {
                return ElementSet.Where(item => !item.DeletedOn.HasValue);
            }
        }

--------------------------------------------

REMOVE DIRECTINCOME? ONLY RATINGS + TOTAL AMOUNT?

TRY TO CREATE OPEN COLLECTIVE EXAMPLE

TRY TO CREATE PUBLIB LIST EXAMPLES?

TRY TO CREATE ONLINE BINGO!

---
COMMUNITY

* https://github.com/forCrowd/WealthEconomy/community
* https://opensource.guide/starting-a-project/#launching-your-own-open-source-project

* http://keepachangelog.com/en/1.0.0/

---

* secured user (dto?) - instead of resetvalues() method!

* guest account info box!

* ng build outDir structure - with npm build -> gulp "build" -> ng build + move + edit

* update "restrictUserNames" if there is any

* Microsoft login is gone for know, follow this issue:
https://github.com/aspnet/AspNetKatana/issues/48

And this can be updated:
https://stackoverflow.com/questions/22229593/get-e-mail-of-user-authenticated-with-microsoft-account-in-asp-net-identity

---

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
