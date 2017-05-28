[[_Internal]]

							* menu small size doesn't work again!

						* test external login?

* try to merge all updatedUser -> currentUser parts in account.service?

* CONTINUE WITH SIMPLYFING THE THINGY!
REMOVE DB MIGRATION INITIAL THINGIES! NO CALCULATED FIELD, KEEP THEM AS A NORMAL FIELD
FIRST, UPDATE THEM MANUALLY
LATER, UPDATE THEM THROUGH WINDOWS TASK SORT OF SERVICE?
LATER, SIGNALR TO UPDATE THE CLIENTS?

REMOVE DIRECTINCOME? ONLY RATINGS + TOTAL AMOUNT?

TRY TO CREATE OPEN COLLECTIVE EXAMPLE

TRY TO CREATE PUBLIB LIST EXAMPLES?

---
DB CHANGES + 0.78.0 MIGRATION?

select UserId, Count(RoleId)
	from UserRole
	Group by UserId
	Having Count(RoleId) > 1
--select * from Role
select * from [user] where UserName like '%admin%'

delete from UserRole where UserId = 1 and RoleId = 2

select * from UserRole where UserId = 1

insert into UserRole (UserId, RoleId, CreatedOn, ModifiedOn)
	Select Id, 2, GETDATE(), GETDATE() From [User] Where EmailConfirmed = 0

insert into UserRole (UserId, RoleId, CreatedOn, ModifiedOn)
	Select Id, 3, GETDATE(), GETDATE() From [User] Where EmailConfirmed = 1

---
guest 1
regular 2
admin 3?

---

* guest account info box!

* resend confirmation email case - even if its the first time, it says it's already been send?

* // TODO: setComputedFields is never true?

* ng build outDir structure - with npm build -> gulp "build" -> ng build + move + edit

* update "restrictUserNames" if there is any

* register vs registerguest -> same, as long as email is not confirmed?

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
