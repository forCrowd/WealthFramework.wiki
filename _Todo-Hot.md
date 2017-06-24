[[_Internal]]

conflicts
* if local resource pool is in "modified" state, then it fails due to "RowVersion" conflict
 * don't let the resource pool to be updated in manager page (and in signalr case, just ignore server version?)
 * and in editor, there seem to be no problem, because it updates "userelementcell", but computed field is on "element cell"

* instead of refresh, timer subscribe?
* refresh - isbusy?

initial values for computed fields
* both server + client
* clean database needs updatecomputedfields or manually set all these fields?

security
* don't allow "computed fields" to be updated by the user when saving resourcepool for instance?

advanced
* web worker with admin token + signalr
* don't allow users to update theirs

---

UI - if the action is about navigating to a new page, then it should be a "link", otherwise "button"
right now everything is a button????? hangi dallama yapti lan bunu bole?!?!?!?

account controller - instead of returning updatedUser - let the client request new user?

is a resourcepool can be deleted by another user?

IS THIS NECESSARY?
var userId = this.GetCurrentUserId();
if (!userId.HasValue)
	throw new HttpResponseException(HttpStatusCode.Unauthorized);

updatecomputedfields - all resource pool update - scan method: Order by modified on + iterate until date is smaller than last scan date

All + alllive + allliveincluding -> getAll(boolean: filterDeleted, includeproperties)

https://github.com/ - wiki edits?

ratingcount - if the user has an initial rating (userresourcepool + field + cell), start with 1, otherwise 0
same goes for other computed fields

two resourcepoolcontroller?

replace statuscode(nocontent) with Ok();

swagger

resourcepoolapicontroller - resourcepoolmanager dispose?

ResourcePoolManager.AllLive.SingleOrDefaultAsync(item => item.Id == key); vb. - findliveasync?!

delete this? CreateConnect2EffectDemo

resourcepoolrepository - create sample resouce pools ?!?!?!?

ng build -prod -sm -> web.config? -> http to https ??!?!?!

datatype -> byte????

sample admin - haspassword 0 ?

|| cell.ElementField.DataType == (byte)ElementFieldDataType.DirectIncome) // TODO?

live records? userlementfieldset + userelementcellset
        public IEnumerable<Element> ElementSetLive
        {
            get
            {
                return ElementSet.Where(item => !item.DeletedOn.HasValue);
            }
        }

--------------------------------------------

* CONTINUE WITH SIMPLYFING THE THINGY!
REMOVE DB MIGRATION INITIAL THINGIES! NO CALCULATED FIELD, KEEP THEM AS A NORMAL FIELD
FIRST, UPDATE THEM MANUALLY
LATER, UPDATE THEM THROUGH WINDOWS TASK SORT OF SERVICE?
LATER, SIGNALR TO UPDATE THE CLIENTS?

REMOVE DIRECTINCOME? ONLY RATINGS + TOTAL AMOUNT?

TRY TO CREATE OPEN COLLECTIVE EXAMPLE

TRY TO CREATE PUBLIB LIST EXAMPLES?

TRY TO CREATE ONLINE BINGO!

---
COMMUNITY

* https://github.com/forCrowd/WealthEconomy/community
* https://opensource.guide/starting-a-project/#launching-your-own-open-source-project

---

* secured user (dto?) - instead of resetvalues() method!

* guest account info box!

* // TODO: setComputedFields is never true?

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
