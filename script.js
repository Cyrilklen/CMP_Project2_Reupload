/* helps me add the values to the display */
     function appendValue(value) {
            document.getElementById("display").value += value;
        }

        /* clears everything from display */
        function clearDisplay() {
            document.getElementById("display").value = "";
        }

        /* calculates answer */
        function calculate(){
            let expression = document.getElementById("display").value;

            try{
                document.getElementById("display").value = eval(expression);
            }
            catch(error){
                document.getElementById("display").value = "Error";
            }
     }