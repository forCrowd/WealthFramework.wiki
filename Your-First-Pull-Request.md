This is a bit experimental and fun attempt to help you getting familiar with our project and make your first pull request.

In our application, we created a 'Contributors' page. With this quick tutorial, you can add your name and some optional details about yourself to this page and send these changes to us as a pull request.

* In order to continue, first follow the steps in 'Getting Started' page and make the project ready on your computer.  
[[Getting Started]]

* Open and see 'Contributors' page in your browser before you edit.
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 1](Images/Your-First-Pull-Request/Step1.png?v=1)](Images/Your-First-Pull-Request/Step1.png?v=1)

* In Visual Studio open Solution Explorer - 1. Presentation Layer - ngClient\\_system\views\content\contributors.html file.

[![Step 2](Images/Your-First-Pull-Request/Step2.png?v=1)](Images/Your-First-Pull-Request/Step2.png?v=1)

* To create your own row, copy sample 'tr' block in the beginning of the file and paste it between last 'tr' and 'tbody' in the table. Edit this new row with your own details and save your changes:
 * Your name & nickname
 * Expertise (Optional): What would be your main role in case you would like to contribute to an open source project? Coder, designer, tester, documentation, support, social media, other?
 * Skills (Optional): What would be your top skills (max 5)?
 * Experience (Optional): Years of experience in your area?
 * Contacts (Optional): Your contact details. Use Font Awesome icons for different websites.  
http://fontawesome.io/icons/
 * Joined on: The date that you're making this contribution in "day, month, year" format with numeric values.
 * About these optional questions, we wanted to ask them to make this interaction little bit more rich and it's part of the experiment. Please feel free to answer or ignore them.

[![Step 3](Images/Your-First-Pull-Request/Step3.png?v=1)](Images/Your-First-Pull-Request/Step3.png?v=1)

* To see your changes, refresh your browser.  
[http://localhost:15002/_system/content/contributors](http://localhost:15002/_system/content/contributors)

[![Step 4](Images/Your-First-Pull-Request/Step4.png?v=1)](Images/Your-First-Pull-Request/Step4.png?v=1)

* After completing your changes, open Solution Explorer - 6. Solution Items - SolutionItems\Documents\CHANGELOG.md file.

* Add a new version line by increasing the middle number by one and making the last number zero (e.g. 0.59.0 or 0.59.1 will become 0.60.0). Under it, add a new line: 'New contributor: [your name or your nickname]'.

[![Step 5](Images/Your-First-Pull-Request/Step5.png?v=1)](Images/Your-First-Pull-Request/Step5.png?v=1)

* In Github Desktop, go to 'Changes' tab and fill 'Summary' textbox with the version number you're working on. Click 'Commit to Master', and then 'Sync'.

[![Step 6](Images/Your-First-Pull-Request/Step6.png?v=1)](Images/Your-First-Pull-Request/Step6.png?v=1)

* Click 'Pull Request'. Change your target branch to 'forCrowd/publish' from dropdown. Enter the same version number into 'Title' textbox and click 'Send Pull Request'.

[![Step 7](Images/Your-First-Pull-Request/Step7.png?v=1)](Images/Your-First-Pull-Request/Step7.png?v=1)

* Hooray, you sent your first pull request! When we get your request, we will gather for a quick meeting to review your changes and let you know our decision through your 'Pull Request' page.

[![Step 8](Images/Your-First-Pull-Request/Step8.png?v=1)](Images/Your-First-Pull-Request/Step8.png?v=1)  
_Photo by [One Wiki to Rule Them All](http://lotr.wikia.com/wiki/Ents) / CC BY-SA_

* If your changes are okay, they will be published to our website with the next update.

Hope you enjoyed our quick trip. Please feel free to contact us for issues, questions or suggestions.