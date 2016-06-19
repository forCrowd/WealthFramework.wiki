In order to run this project on a Windows operating system, follow these steps:

* Download and install Visual Studio 2015 Community Edition  
https://www.visualstudio.com/en-us/downloads/download-visual-studio-vs.aspx

* Download and install node.js (Windows Installer)  
https://nodejs.org/en/download/

* Download and install Github Desktop  
https://desktop.github.com/

* Clone the project from its Github page  
https://github.com/forCrowd/WealthEconomy

[[Images/Getting-Started/Step1.png]]

* Open solution file with Visual Studio

[[Images/Getting-Started/Step2.png]]

* After opening the solution, Visual Studio will start restoring node & bower packages. Wait for all packages to be downloaded.

[[Images/Getting-Started/Step3.png]]

* Build the solution. This time it will start restoring nuget packages, again wait for all packages to be downloaded.

[[Images/Getting-Started/Step4.png]]

* Set startup projects in Solution Explorer - WealthEconomy - right click & Properties - Common Properties - Startup Project tab. Choose 'Multiple startup projects' option and in the list, set ngClient & WebApi projects to 'Start'. Click Apply.

[[Images/Getting-Started/Step5.png]]

* (Optional) Set Start Actions in Solution Explorer - ngClient - right click & Properties - Web tab. Choose 'Don't open a page. Wait for a request from an external application.' option in 'Start Action' block and click Save. Apply same action to WebApi project as well. If you skip this optional step, it will keep opening two pages each time you run the application.

[[Images/Getting-Started/Step6.png]]

* Run the application by clicking Debug - Start Without Debugging. You should see IIS Express icon on the system tray.  
If you right click it and click Show All Applications, you should see both ngClient and WebApi applications.

[[Images/Getting-Started/Step7.png]]

* Navigate to home page of ngClient application with your browser  
[http://localhost:15002/](http://localhost:15002/)

![Alt attribute text Here](Images/Getting-Started/Step8.png)
[![Alt attribute text Here](Images/Getting-Started/Step8.png)](http://Yoursite.com)
[![Alt attribute text Here](Images/Getting-Started/Step8.png)](Images/Getting-Started/Step8.png)

[[Images/Getting-Started/Step8.png]](Images/Getting-Started/Step8.png)
[[Images/Getting-Started/Step8.png]]([Images/Getting-Started/Step8.png])
[[Images/Getting-Started/Step8.png]]([[Images/Getting-Started/Step8.png]])
