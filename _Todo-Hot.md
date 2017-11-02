[[_Internal]]

test delete entities ?!

+++

	declare var require: any;
	export function highchartsFactory() {
		return require("highcharts");
	}

+++

models -> entities + namespace fix (wealthcontext had to be in entites namespace?)
elementfield enum!
' -> "

+++

WONT WORK?

        var entity = super.createEntity(typeName, config, entityState, mergeStrategy) as EntityBase;
        entity.initialize();
        return entity;

        response.results.forEach((result: EntityBase) => {
        result.initialize();
        });

rating + numericvalue same?

other similar ones?

delete obsolete resourcepools

+++

will be tested
init() - setOthers -> field.setOtherUsersIndexRatingTotal();

check detached state - delete first and then add it again, see whether it has correct values?

check these:		
dataTypeChanged$
indexEnabledChanged$

+++

        // Act
        var userCell = TestHelpers.getUserElementCell(cell);
        userCell.DecimalValue = 10;

        // This has to be called manually in order to update the cached value
        // In the application, this is done by updateElementCellDecimalValue method under userService.js
        // TODO Fix this!
        cell.setCurrentUserNumericValue();
		
+++

cell tests are more or less okay, continue with item, field, element, resourcepool

seek & destroy

// TODO Manually update?!

// This is out of pattern!

+++

* use emit + subcribe combo for internal changes, instead of updateRelated blocks?
* to be able to subscribe at the right moment, tried to use "initializer" of breeze entities
 * createEntity case works
 * attachEntity doesn't work - since first it gets "elementcell", when initializer being called, "elementfield" is null
  * to avoid this, tried to use "resource pool's initializer" for all entities, but still, some entities are being attached, after its "resource pool", so still it won't work..
  * it seems, in breezejs, after attachEntity + linkRelatedEntities, it should raise an event, so we can handle it at the right moment?

+++

* UPDATE CONTENT
* AGGRESSIVE VS PASSIVE
* LOWESTTOHIGHEST VS HIGHEST..
TRY TO MAKE IT SIMPLE!

+++

resourcepool.selectedElement -> move to editor?

+++

LIVE DB UDPATES:
* set initialvalue of all cmrp - both example + live!

update resourcepool set initialvalue = 100 where initialvalue = 0 or initialvalue is null

delete UserElementCell
	from UserElementCell uec
	join ElementCell ec on uec.ElementCellId = ec.Id
	join ElementField ef on ec.ElementFieldId = ef.Id
	where DataType = 11 or DataType = 12
	
delete ElementCell
	from ElementCell ec
	join ElementField ef on ec.ElementFieldId = ef.Id
	where DataType = 11 or DataType = 12
	
delete ElementField where DataType = 11 or DataType = 12

+++
	
* https://github.com/ - wiki edits?

* ng build -prod -sm -> web.config? -> http to https ??!?!?!

* confirm email.component.ts - if (typeof token === "undefined") { section async check!

+++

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

live records? userlementfieldset + userelementcellset
public IEnumerable<Element> ElementSetLive
{
	get
	{
		return ElementSet.Where(item => !item.DeletedOn.HasValue);
	}
}

+++

new wealtheconomycontext is probably wrong! and now resourcepoolmanager is the same!
all should be done through owin.get<set> set?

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

account controller - instead of returning updatedUser - let the client request new user? - is this possible?

improve singleusetoken - try to login immediately but then what and how to return (external login)
https://stackoverflow.com/questions/31081190/granting-access-token-manually-mvc-web-api

also probably these singleusetoken fields needs to be cleaned? - LIVE
select SingleUseToken, * from [user] order by CreatedOn desc

query cache!

breezejs - 404 return status 0? - also error object?`

user resource pool rate -> resource pool total -> resource pool others'? and others

create sample cmrps through front-end?

breezejs is using overwrites changes - try to introduce something like "merge unchanged properties"!

exceptions - parse sourcemap doesn't work again?

UI - if the action is about navigating to a new page, then it should be a "link", otherwise "button"
right now everything is a button????? hangi dallama yapti lan bunu bole?!?!?!?

two resourcepoolcontroller?

swagger - THIS IS GOOD AND EASY TO INSTALL BUT DOESNT COVER WITH ODATA V3?

resourcepoolapicontroller - resourcepoolmanager dispose?

--------------------------------------------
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
