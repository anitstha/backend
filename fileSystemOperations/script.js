/*
const fs = require('fs');

// write file
fs.writeFile("test.txt", "Hello, this is the test file.", function (err) {
    if (err) console.error(err);
    else console.log("file created sucessful");
})

// append file
fs.appendFile("test.txt", " This is the text written after original text.", function (err) {
    if (err) console.error(err);
    else console.log("append sucessful");
})

// rename file name
fs.rename("test.txt", "hello.txt", function (err) {
    if (err) console.error(err);
    console.log("Renamed file");

})

// copy file
fs.copyFile("hello.txt", "./copy/copied.txt", function (err) {
    if (err) console.error(err.message);
    else console.log("File copied sucessfully");
})

//delete file
fs.unlink("hello.txt", function (err) {
    if (err) console.error(err.message);
    else console.log("File deleted sucessfully");
})

// delete blank folder
//can use rm instead of rmdir for deleting folder
fs.rmdir("./folder1", function (err) {
    if (err) console.error(err.message);
    else console.log("Folder deleted");
})

// delete folder
fs.rmdir("./folder1", { recursive: true }, function (err) {
    if (err) console.error(err.message);
    else console.log("Folder deleted");
})
*/

// http

const http = require("http");

const server = http.createServer(function (req, res) {
    res.end("hello world");
})

server.listen(3000);