---
title: "Electron app"
summary: "A desktop app to edit attachments in the server"
description: "A desktop app I built at Scayla to edit files stored in the cloud, without downloading and uploading them by hand."
image: ../../assets/images/inline-edit/install.png
imageAlt: "Installer window: drag Scayla Companion App to Applications"
background: "#2980b9"
text: white
order: 3
link: https://stage-aws.scayla.com/companion-app
---

At [Scayla](https://scayla.com) we have been working on an SAP app which combines and facilitates the management of invoices, contracts, projects, documents, emails... by automatically indexing your data - for example, converting an attachment in an email into its own document with "people involved" and its related documents.

![A document open in Scayla, with an empty list of attachments](../../assets/images/inline-edit/document.png)

These _objects_ support the upload of files which are stored in the cloud. The user can preview them, download them, and change its properties (name, tags, description...,) but being the file stored in the cloud, it's a read only entity.

![Logo.png in the list of attachments, with its action buttons](../../assets/images/inline-edit/attachment.png)

This brings, sort of incidentally, the question that bootstrapped this whole project: _Can we not edit the file as well?_\
An obvious (but incomplete) solution would be just to: (1) Download the file, (2) edit it, (3) upload it back and (4) delete the original element. Although as a workaround is perfectly valid, there are many obvious drawbacks as well: We need to (a) rewrite/reenter all properties, (b) rewrite its description... and (c) the "created at" date would not be the same.

A neater solution, from a high level perspective, would be to: (1) Download the file, (2) edit it and (3) replace the original file on re-upload. This has none of the drawbacks (a,b,c) and presents a much cleaner user experience.\
From a slightly lower level perspective, we would have to: Get a download token and a one-time upload token _only valid for this file_, edit it at will and re-upload it through a URL that uses the token: That way the system can know it's the same file and replace it. And to do this smoothly (from a user perspective), the whole process should happen automatically (trusting a user to copy-paste the token is not safe or fool-proof.)

How can such a process happen automatically? Do we want to trust the user will upload the file in the same tab? That they will not forget to upload, or upload in a diffent tab, or browser...?\
For it to happen automatically, we need to "listen" for file changes, and automatically upload the file after it's finished editing in the computer.

![Tooltip on the edit button: Edit this attachment in your computer](../../assets/images/inline-edit/inline-edit.png)

Due to security issues, Javascript does not have access to the File System (it shouldn't!) so we must employ a native desktop app which perform the tasks Javascript can't. We are getting close to the solution: We need an application that downloads the file, listens for file changes and uploads it back to the server once finished. But how can we be sure the application stays secure by not exposing any passwords? By using a one time password.

After the user has downloaded and installed the app:

![Installer window: drag Scayla Companion App to Applications](../../assets/images/inline-edit/install.png)

... The user can click on the Inline Edit button, and if the app isn't already opened the system will detect it and prompt to open it for you

![Dialog asking to open the Scayla Companion App](../../assets/images/inline-edit/open-app.png)

This is achieved by associating the application with a protocol

![Browser prompt asking to open the Scayla Companion App](../../assets/images/inline-edit/open-protocol.png)

Once opened, we can _inline-edit_ the file by requesting the server for a one-time password (a token) which will allow us to download the file securely and upload it in the future (which will inform the server of _which file_ it must replace.)

![Logo.png downloading, shown in both Scayla and the companion app](../../assets/images/inline-edit/downloading.png)

After the file is downloaded, it opens the file automatically. If the user wants to edit it in a different (non-default) program, they are free to do so: they just need to access their Downloads folder and open the file with the program of their choice. Once opened, they can edit it (in our case we added some blue lines) and save.

![Dialog offering to upload the edited file to the server](../../assets/images/inline-edit/saved.png)

The system will detect the file was saved and prompt the option to upload. The user can keep editing the file and once finished (and saved) upload it back.

![Companion app uploading Logo.png at 100%](../../assets/images/inline-edit/uploading.png)

Same as the download, the upload also shows the file progress.

![Dialog confirming that Logo.png was uploaded](../../assets/images/inline-edit/uploaded.png)

Once uploaded, we can close the dialog. We also have the option to delete the file in the computer (to keep our folders clean.)

![Menu bar item of the companion app, with status Connected](../../assets/images/inline-edit/menu.png)\
(the app could be hidden during the whole process, the information about whether we are currently editing a file is shown here)

The file is downloaded, and can be previewed - the preview will show the changes.

![Preview Attachment button in the list of attachments](../../assets/images/inline-edit/preview-btn.png)

![Preview of the logo with the new blue lines drawn on it](../../assets/images/inline-edit/preview-img.png)

The app is built with Electron (a Chromium compiler that allows the applications to be written in Node and Typescript, allowing code sharing between Scayla and this app) and connects with the application through a local Websocket connection

![Log of the websocket messages for one edit](../../assets/images/inline-edit/websocket.png)\
In this image we can see all the steps: _d -_ downloading, _fd_ - file downloaded, _fs -_ file saved (in this example it was saved several times), _u_ - uploading, _fu_ - file uploaded and _r_ - file removed from the filesystem. The Websocket allows file system events (to which Javascript has no access) to be controlled through websockets. Neat!
