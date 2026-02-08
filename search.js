function myFunction() {
  // This is to get the text attribute by id so it can be copied to clipboard
  var copyText = document.getElementById("myInput");
  // On Text Select
  copyText.select();
  copyText.setSelectionRange(0, 99999) // This is the selection range the attribute takes to be selected
  document.execCommand("copy"); // give the attribute a commad which is to copy the text hope the expalaton helps
  alert("Copied the text: " + copyText.value); // This is just an alert to notify that the text has been selected + the attribute that it selected
}