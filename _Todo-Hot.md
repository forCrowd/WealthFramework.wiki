[[_Internal]]

    getReturnUrl(): any {
        return this.dataService.loginReturnUrl || "/app/account";
    }
	??

import { BreezeBridgeAngular2Module } from "breeze-bridge-angular2";
import { CustomEntityManager } from "./services/custom-entity-manager.service";

data.service double init?

and etc.! yeter bea!

ARTICLES & NOTES

angular 2 upgrade article?

article for ng2 sourcemaps?

twitter - looking for example

profile pictures!
https://en.wikipedia.org/wiki/File:2000_Holden_Astra_(TS)_CD_Olympic_Edition_5-door_hatchback_(2015-07-10)_01.jpg

One of the perks that your mother works at a computer shop..
	
***

* npm install - scripts - gulp default!
* "start": "tsc && concurrently \"tsc -w\" \"lite-server\" ",
* package.json  
create a custom script for fonts and settings with "scripts"
https://docs.npmjs.com/misc/scripts

* typescript Object Rest & Spread - can be used in manager page?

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

***

* contributors page - mission2 - Reviewed on + sync.
let them create a new cmrp, through client, webapi, sql-server?

* smartasp.net - .net core? - core works!  
continue with ngclientcore + webapicore?

* open/public intel service

* expand('User' - brings all user info ?!?!? http://stackoverflow.com/questions/10781309/asp-net-mvc-4-webapi-manually-handle-odata-queries http://stackoverflow.com/questions/33126251/webapi-odata-pre-filtering-expand-queries

* UseFixedValue doesn't work at all! fix it! also check resourcePool.UseFixedResourcePoolRate case!

* number of sales fix - item.numberOfSales / element.numberOfSales - Total Cost Index

* Low sales vs high sale case - is this correct?

Org1 price 100 sales 5  
Org2 price 150 sales 100  
Org3 price 200 sales 100  
Org4 price 300 sales 5  
still Org1 gets the most?  
