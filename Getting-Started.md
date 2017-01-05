In order to run this project on a **Windows** operating system, follow these steps (click on the images to enlarge them):

* 1/12) Install [Visual Studio 2015 Community Edition](https://www.visualstudio.com/en-us/downloads/download-visual-studio-vs.aspx)

* 2/12) Install [node.js (Windows Installer)](https://nodejs.org/en/download/)

* 3/12) Install [Github Desktop](https://desktop.github.com/)

* 4/12) Fork [our project](https://github.com/forCrowd/WealthEconomy)

[![Step 4](Images/Getting-Started/Step4.png?v=3)](Images/Getting-Started/Step4.png?v=3)

* 5/12) Open **Github Desktop** and **Clone** the project.
 * Click **+** icon at left-top corner of the application.
 * Select **Clone** option.
 * Select **WealthEconomy** in repository list.
 * Click **Clone repository**.

[![Step 5](Images/Getting-Started/Step5.png?v=3)](Images/Getting-Started/Step5.png?v=3)

* 6/12) Open the solution in **Visual Studio**.
 * Select **WealthEconomy** in your repository list on the left side.
 * Right click and click **Open in Explorer**.
 * Double click on **WealthEconomy.sln** file.

[![Step 6](Images/Getting-Started/Step6.png?v=3)](Images/Getting-Started/Step6.png?v=3)

* 7/12) After opening the solution, **Visual Studio** will start downloading **node** packages. Wait for packages to be downloaded. At the end, **Output** window should be like the image below.

[![Step 7](Images/Getting-Started/Step7.png?v=3)](Images/Getting-Started/Step7.png?v=3)

* 8/12) After **node** packages, Visual Studio will start processing **gulp** tasks. Wait for gulp tasks to be completed. At the end, **Task Runner Explorer** window should be like the image below.

[![Step 8](Images/Getting-Started/Step8.png?v=4)](Images/Getting-Started/Step8.png?v=4)

* 9/12) Set **ngClient2** and **WebApi** as your startup projects.
 * Click **View** - **Solution Explorer** on the menu.
 * In **Solution Explorer**, select **Solution - 'Wealth Economy'** at the top.
 * Right click and click **Properties**.
 * In **Common Properties** - **Startup Project**, select **Multiple startup projects:** option.
 * In projects list, for **ngClient2** choose **Start without debugging** and for **WebApi** choose **Start** in dropdown in **Action** column.
 * Click **Apply**.

[![Step 9](Images/Getting-Started/Step9.png?v=5)](Images/Getting-Started/Step9.png?v=5)

* 10/12) (Optional\*) Set **Start Actions** of **ngClient2** and **WebApi** projects to **Don't open a page**.
 * Click **View** - **Solution Explorer** on the menu.
 * In **Solution Explorer**, select **ngClient2** project.
 * Right click and click **Properties**.
 * In **Web** tab, **Start Action** block, select **Don't open a page. Wait for a request from an external application.** option.
 * Click **Save** on the menu.
 * Apply same operation to **WebApi** project as well.

\* If you skip this optional step, it will keep opening two pages each time you run the application.

[![Step 10](Images/Getting-Started/Step10.png?v=4)](Images/Getting-Started/Step10.png?v=4)

* 11/12) Run the application by clicking **Debug** - **Start Without Debugging** on the menu. During **build** operation, Visual Studio will start downloading **Nuget** packages, wait for it to be completed.

[![Step 11](Images/Getting-Started/Step11.png?v=4)](Images/Getting-Started/Step11.png?v=4)

* 12/12) Open **ngClient2** application in your browser by navigating to the following link:  
[http://localhost:15003/](http://localhost:15003/)

[![Step 12](Images/Getting-Started/Step12.png?v=4)](Images/Getting-Started/Step12.png?v=1)

Setup is now complete, you can play around with our project on your computer.

Please feel free to contact us for issues, questions or suggestions.
