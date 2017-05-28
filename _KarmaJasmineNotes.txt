test notes

* Do not re-configure TestBed after calling createComponent.

always call detectChanges()

webpack doesn't need to call compileComponents()

Do not configure the TestBed after calling compileComponents. Make compileComponents the last step before calling TestBed.createComponent to instantiate the component-under-test.

async() | fakeAsync() & tick() | jasmine done()

spy to fake a function

triggerEventHandler & buttonclickevents & helper ?
	
testhostcomponent?

router-stubs.ts -> re-usable test helper class

page object

NO_ERRORS_SCHEMA!

@Directive? - http-button?
