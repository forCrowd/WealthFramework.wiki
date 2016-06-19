In order to run this project on a Windows operating system, follow these steps:

* Download and install Visual Studio 2015 Community Edition  
https://www.visualstudio.com/en-us/downloads/download-visual-studio-vs.aspx

* Download and install node.js (Windows Installer)  
https://nodejs.org/en/download/

* Download and install Github Desktop  
https://desktop.github.com/

* Go to project's page on Github and fork it to your account  
https://github.com/forCrowd/WealthEconomy

[![Step 1](Images/Getting-Started/Step1.png?v=2)](Images/Getting-Started/Step1.png?v=2)

* Open Github Desktop and clone the project

[![Step 2](Images/Getting-Started/Step2.png?v=2)](Images/Getting-Started/Step2.png?v=2)

* Open solution file with Visual Studio

[![Step 3](Images/Getting-Started/Step3.png?v=2)](Images/Getting-Started/Step3.png?v=2)

* After opening the solution, Visual Studio will start restoring node & bower packages. Wait for all packages to be downloaded.

[![Step 4](Images/Getting-Started/Step4.png?v=2)](Images/Getting-Started/Step4.png?v=2)

* Build the solution. This time it will start restoring nuget packages, again wait for all packages to be downloaded.

[![Step 5](Images/Getting-Started/Step5.png?v=2)](Images/Getting-Started/Step5.png?v=2)

* Set startup projects in Solution Explorer - WealthEconomy - right click & Properties - Common Properties - Startup Project tab. Choose 'Multiple startup projects' option and in the list, set ngClient & WebApi projects to 'Start'. Click Apply.

[![Step 6](Images/Getting-Started/Step6.png?v=2)](Images/Getting-Started/Step6.png?v=2)

* (Optional) Set Start Actions in Solution Explorer - ngClient - right click & Properties - Web tab. Choose 'Don't open a page. Wait for a request from an external application.' option in 'Start Action' block and click Save. Apply same action to WebApi project as well. If you skip this optional step, it will keep opening two pages each time you run the application.

[![Step 7](Images/Getting-Started/Step7.png?v=2)](Images/Getting-Started/Step7.png?v=2)

* Run the application by clicking Debug - Start Without Debugging. You should see IIS Express icon on the system tray.  
If you right click it and click Show All Applications, you should see both ngClient and WebApi applications.

[![Step 8](Images/Getting-Started/Step8.png?v=2)](Images/Getting-Started/Step8.png?v=2)

* Navigate to home page of ngClient application with your browser  
[http://localhost:15002/](http://localhost:15002/)

[![Step 9](Images/Getting-Started/Step9.png?v=2)](Images/Getting-Started/Step9.png?v=2)

Now you can play around with our project on your computer.

Please feel free to contact us for issues, questions or suggestions.
