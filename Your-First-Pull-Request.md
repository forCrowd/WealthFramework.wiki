This is a bit experimental and fun attempt to help you getting familiar with our project and make your first pull request.

In our application, we created a **Contributors** page. With this tutorial, you can add your name and some optional details about yourself to this page and send these changes to us as a pull request (click on the images to enlarge them):

* 1/7) In order to continue, first follow the steps in **Getting Started** page and make the project ready on your computer.  
[[Getting Started]]

* 2/7) Open and see **Contributors** page in your browser before you edit.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 2](Images/Your-First-Pull-Request/Step2.png?v=2)](Images/Your-First-Pull-Request/Step2.png?v=2)

* 3/7) In **Visual Studio** open and update **contributors.html** file.
 * Click **View** - **Solution Explorer** on the menu.
 * Type **contributors.html** into **Search textbox**.
 * Double click on **contributors.html**.
 * Copy sample **tr** block in the beginning of the file.
 * Paste it between last **tr** and **tbody** in the table.
 * Edit this new row with your own details:
 * **Your name & nickname**
 * **Expertise (Optional)**: What would be your main role in case you would like to contribute to an open source project? Coder, designer, tester, documentation, support, social media, other?
 * **Skills (Optional)**: What would be your top skills (max 5)?
 * **Experience (Optional)**: Years of experience in your area?
 * **Contacts (Optional)**: Your contact details. Use Font Awesome icons for different websites.  
http://fontawesome.io/icons/
 * **Joined on**: The date that you're making this contribution in **day**, **month**, **year** format with numeric values.
 * About these optional questions, we wanted to ask them to make this interaction little bit more rich and it's part of the experiment. Please feel free to answer or ignore them.
 * Click **Save** icon on the menu to save your changes.

[![Step 3](Images/Your-First-Pull-Request/Step3.png?v=2)](Images/Your-First-Pull-Request/Step3.png?v=2)

* 4/7) Refresh your browser to see your changes.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 4](Images/Your-First-Pull-Request/Step4.png?v=2)](Images/Your-First-Pull-Request/Step4.png?v=2)

* 5/7) Open and update **CHANGELOG.md** file.
 * In **Solution Explorer**, type **CHANGELOG.md** into **Search textbox**.
 * Determine **new version number**:  
   . See **last version number** in the file.  
   . **Increase middle number by one**.  
   . Make the **last number zero**.  
For example: **0.59.0** becomes **0.60.0**, or again **0.59.1** becomes **0.60.0**.
 * Add your changes in the following format:  

```

**[New version number]**

* New contributor: [Your name or username]

```

[![Step 5](Images/Your-First-Pull-Request/Step5.png?v=2)](Images/Your-First-Pull-Request/Step5.png?v=2)

* 6/7) In **Github Desktop**, **Commit** your changes and **Sync**.
 * Go to **Changes** tab.
 * Fill **Summary** textbox with **new version number**.
 * Click **Commit to Master**.
 * Click **Sync**.

[![Step 6](Images/Your-First-Pull-Request/Step6.png?v=2)](Images/Your-First-Pull-Request/Step6.png?v=2)

* 7/7) Send your changes as a **Pull Request**.
 * Click **Pull Request**.
 * Change your target branch to **forCrowd/publish** from dropdown.
 * Enter **new version number** into **Title** textbox.
 * Click **Send Pull Request**.

[![Step 7](Images/Your-First-Pull-Request/Step7.png?v=2)](Images/Your-First-Pull-Request/Step7.png?v=2)

Hooray, you sent your first pull request!

After reviewing your changes, we will contact you back through your **Pull Request** page. If everything is okay, they will be published to our website with the next update.

Hope you enjoyed our quick tutorial.

Please feel free to contact us for issues, questions or suggestions.
