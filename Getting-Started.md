In order to run this project on a **Windows** operating system, follow these steps (click on the images to enlarge them):

* Download and install **Visual Studio 2015 Community Edition**.  
https://www.visualstudio.com/en-us/downloads/download-visual-studio-vs.aspx

* Download and install **node.js (Windows Installer)**.  
https://nodejs.org/en/download/

* Download and install **Github Desktop**.  
https://desktop.github.com/

* Go to project's page on **Github** and **Fork** it to your account.  
https://github.com/forCrowd/WealthEconomy

[![Step 1](Images/Getting-Started/Step1.png?v=2)](Images/Getting-Started/Step1.png?v=2)

* Open **Github Desktop** and **Clone** the project.
 * Click **+** icon at left-top corner of the application.
 * Select **Clone** option.
 * Select **WealthEconomy** in repository list.
 * Click **Clone repository**.

[![Step 2](Images/Getting-Started/Step2.png?v=1)](Images/Getting-Started/Step2.png?v=1)

* Open the solution in **Visual Studio**.
 * Select **WealthEconomy** in your repository list on the left side.
 * Right click and click **Open in Explorer**.
 * Double click on **WealthEconomy.sln** file.

[![Step 3](Images/Getting-Started/Step3.png?v=1)](Images/Getting-Started/Step3.png?v=1)

* After opening the solution, **Visual Studio** will start restoring **node** & **bower** packages. Wait for all packages to be downloaded.

[![Step 4](Images/Getting-Started/Step4.png?v=1)](Images/Getting-Started/Step4.png?v=1)

* Build the solution by clicking **Build** - **Build Solution** on the menu. This time it will start restoring **nuget** packages, again wait for all packages to be downloaded.

[![Step 5](Images/Getting-Started/Step5.png?v=1)](Images/Getting-Started/Step5.png?v=1)

* Set **ngClient** and **WebApi** as your startup projects.
 * Click **View** - **Solution Explorer** on the menu.
 * In **Solution Explorer**, select **Solution - 'Wealth Economy'** at the top.
 * Right click and click **Properties**.
 * In **Common Properties** - **Startup Project**, select **Multiple startup projects:** option.
 * In projects list, for **ngClient** and **WebApi**, choose **Start** in dropdown in **Action** column.
 * Click **Apply**.

[![Step 6](Images/Getting-Started/Step6.png?v=2)](Images/Getting-Started/Step6.png?v=2)

* (Optional) Set **Start Actions** of **ngClient** and **WebApi** projects to **Don't open a page**.
 * Click **View** - **Solution Explorer** on the menu.
 * In **Solution Explorer**, select **ngClient** project.
 * Right click and click **Properties**.
 * In **Web** tab, **Start Action** block, select **Don't open a page. Wait for a request from an external application.** option.
 * Click **Save** on the menu.
 * Apply same operation to **WebApi** project as well.
 * If you skip this optional step, it will keep opening two pages each time you run the application.

[![Step 7](Images/Getting-Started/Step7.png?v=1)](Images/Getting-Started/Step7.png?v=1)

* Run the application by clicking **Debug** - **Start Without Debugging** on the menu.

[![Step 8](Images/Getting-Started/Step8.png?v=1)](Images/Getting-Started/Step8.png?v=1)

* Open your browser and navigate to home page of **ngClient** application (or click the link below).  
[http://localhost:15002/](http://localhost:15002/)

[![Step 9](Images/Getting-Started/Step9.png?v=1)](Images/Getting-Started/Step9.png?v=1)

Installation is now complete, you can play around with our project on your computer.

Please feel free to contact us for issues, questions or suggestions.
