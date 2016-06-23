This is an experimental attempt to help you to get familiar with our project and make [your first pull request](https://yourfirstpr.github.io/).

We created a page on our website that lists our [contributors](https://wealth.forcrowd.org/_system/content/contributors).

Your mission dear potential contributor, should you choose to accept it, is to fork our project, update this html page by adding your name and some optional details and send it to us as a pull request.

After reviewing it, we will publish your changes to our website with the next update and your mission will be completed.

Before starting to this one, you need to complete **Getting Started** tutorial and make the project ready on your computer.  
[[Getting Started]]

Please note that tutorials only cover **Windows**, **Visual Studio** and **Github Desktop** scenario at the moment.

If you wonder why we are not using an actual task, please read our article on Medium.  
[First Mission: Contributors Page]()

***

Here are the steps for your first pull request (click on the images to enlarge them):

* 1/6) Open and see **Contributors** page in your browser before you edit.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 1](Images/First-Mission-Contributors-Page/Step1.png?v=3)](Images/First-Mission-Contributors-Page/Step1.png?v=3)  

* 2/6) In **Visual Studio** open and update **contributors.html** file.
 * Click **View** - **Solution Explorer** on the menu.
 * Type **contributors.html** into **Search textbox**.
 * Double click on **contributors.html**.
 * Copy sample **tr** block.
 * Paste it between last **tr** and **tbody** in the table.
 * Edit this new row with your own details (\*):  
  . **Your name & nickname**  
  . **Expertise (Optional)**: What would be your main role in case you would like to contribute to an open source project? Coder, designer, tester, documentation, support, social media, other?  
  . **Skills (Optional)**: What would be your top skills (max 5)?  
  . **Experience (Optional)**: How many years of experience do you have in your area?  
  . **Contacts (Optional)**: Add your contact details, each item as a separate `li` element (max 5). Use [Font Awesome](http://fontawesome.io/icons/) for different icons.  
  . **Joined on**: The date that you're making this contribution in **day**, **month**, **year** format with numeric values.
 * Click **Save** icon on the menu to save your changes.
 
\* About these optional questions, we wanted to ask them to make this interaction little bit more rich and it's part of the experiment. Please feel free to answer or ignore them.  
 
[![Step 2](Images/First-Mission-Contributors-Page/Step2.png?v=3)](Images/First-Mission-Contributors-Page/Step2.png?v=3)

* 3/6) Refresh your browser to see your changes.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 3](Images/First-Mission-Contributors-Page/Step3.png?v=3)](Images/First-Mission-Contributors-Page/Step3.png?v=3)

* 4/6) Open and update **CHANGELOG.md** file.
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

[![Step 4](Images/First-Mission-Contributors-Page/Step4.png?v=3)](Images/First-Mission-Contributors-Page/Step4.png?v=3)

* 5/6) In **Github Desktop**, **Commit** your changes and **Sync**.
 * Go to **Changes** tab.
 * Fill **Summary** textbox with **new version number**.
 * Click **Commit to Master**.
 * Click **Sync**.

[![Step 5](Images/First-Mission-Contributors-Page/Step5.png?v=3)](Images/First-Mission-Contributors-Page/Step5.png?v=3)

* 6/6) Send your changes as a **Pull Request**.
 * Click **Pull Request**.
 * Change your target branch to **forCrowd/publish** from dropdown.
 * Enter **new version number** into **Title** textbox.
 * Click **Send Pull Request**.

[![Step 6](Images/First-Mission-Contributors-Page/Step6.png?v=3)](Images/First-Mission-Contributors-Page/Step6.png?v=3)

Hooray, you sent your first pull request!

After reviewing your changes, we will contact you back through your **Pull Request** page. As mentioned earlier, if everything is okay, they will be published to our website with the next update.

Hope you enjoyed our quick tutorial.

Please feel free to contact us for issues, suggestions or for new missions.
