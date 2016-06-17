In order to run this project on a Windows operating system, follow these steps:  
* Download and install Visual Studio 2015 Community Edition  
https://www.visualstudio.com/en-us/downloads/download-visual-studio-vs.aspx
* Download and install node.js (Windows Installer)  
https://nodejs.org/en/download/
* Download and install Github Desktop  
https://desktop.github.com/
* Download the project from our Github page  
https://github.com/forCrowd/WealthEconomy  
SS1
* Open solution file with Visual Studio  
SS2
* After opening the solution, Visual Studio will start restoring node & bower packages. Wait for all packages to be downloaded.  
SS3
* Build the solution. This time it will start restoring nuget packages, again wait for all packages to be downloaded.  
SS4
* Set startup projects: Go to Solution Explorer - WealthEconomy - Right click & Properties - Common Properties - Startup Project tab. Choose 'Multiple startup projects' option and in the list, set ngClient & WebApi projects to 'Start'.  
SS5
* Set Start Actions (Optional): Go to Solution Explorer - ngClient - Right click & Properties - Web tab. Choose 'Don't open a page. Wait for a request from an external application.' in 'Start Action' block. Apply same action to WebApi project as well. If you skip this step, it will keep opening two pages each time you run the application.  
SS6
* Run the application by Debug - Start Without Debugging.  
SS7
* Navigate to [http://localhost:15002/](http://localhost:15002/) with your browser  
SS8
