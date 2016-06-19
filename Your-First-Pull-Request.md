This is a bit experimental and fun attempt to help you getting familiar with our project and make your first pull request to our project.

In our application, we created a 'Contributors' page. With this quick tutorial, you can add your name and some optional details about yourself to this page and send these changes to us as a pull request.

* In order to continue, first follow the steps in 'Getting Started' page and make the project ready in your computer.  
[[Getting Started]]

* After completing 'Getting Started' step, go to 'Contributors' page and see the page that you are going to edit.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 1](Images/Your-First-Pull-Request/Step1.png?v=1)](Images/Your-First-Pull-Request/Step1.png?v=1)

* In Visual Studio and open Solution Explorer - 1. Presentation Layer - ngClient\\_system\content\contributors.html file.

[![Step 2](Images/Your-First-Pull-Request/Step2.png?v=1)](Images/Your-First-Pull-Request/Step2.png?v=1)

* To create your own row, copy sample 'tr' block in the beginning of the file and paste it between last 'tr' and 'tbody' in the table. Edit this new row with your own details and save your changes;
 * Your name & nickname
 * Expertise (Optional): What would be your main role in case you would like to contribute to an open source project? Coder, designer, tester, documentation, support, social media?
 * Skills (Optional): What would be your top skills (max 5)?
 * Experience (Optional): Years of experience in your area?
 * Contacts (Optional): Your contact details. Use Font Awesome icons for different websites.  
http://fontawesome.io/icons/
 * Joined on: The date that you're making this contribution in "day, month, year" format with numeric values.

[![Step 3](Images/Your-First-Pull-Request/Step3.png?v=1)](Images/Your-First-Pull-Request/Step3.png?v=1)

* To see your changes, refresh your browser.
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 4](Images/Your-First-Pull-Request/Step4.png?v=1)](Images/Your-First-Pull-Request/Step4.png?v=1)

* After completing your changes, open Solution Explorer - 6. Solution Items - SolutionItems\Documents\CHANGELOG.md file.

* Add a new version line by increasing the middle number by one. Under it, add 'New contributor: [your name or your nickname]'.

[![Step 5](Images/Your-First-Pull-Request/Step5.png?v=1)](Images/Your-First-Pull-Request/Step5.png?v=1)

* In Github Desktop, go to 'Changes' tab and fill 'Summary' textbox with the version number you're working on. Click 'Commit to Master', and then 'Sync'.

[![Step 6](Images/Your-First-Pull-Request/Step6.png?v=1)](Images/Your-First-Pull-Request/Step6.png?v=1)

* Click 'Pull Request'. Change your target branch to 'forCrowd/publish' from dropdown. Enter the same version number into 'Title' textbox and click 'Send Pull Request'. Hooray, you sent your first pull request!

[![Step 7](Images/Your-First-Pull-Request/Step7.png?v=1)](Images/Your-First-Pull-Request/Step7.png?v=1)

* After a quick meeting, we will contact you through your 'Pull Request' page. If it's okay, your changes will be published with the next update.

[![Step 8](Images/Your-First-Pull-Request/Step8.png?v=1)](Images/Your-First-Pull-Request/Step8.png?v=1)
