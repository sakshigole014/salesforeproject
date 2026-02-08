<?php


//Database connection
$db = new mysqli('localhost','root','','social media dashoard platform');
if(!$db)
{
    ?>
    < script language="javascript">
    alert("Error: Unable to Connect Database");
    </script>
    <?php
}

?>