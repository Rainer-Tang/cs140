            document.getElementById('thisForm').addEventListener('submit', function(event){
            event.preventDefault();
            const visitorName = document.getElementById('visitorName').value;
            const visitorEmail = document.getElementById('visitorEmail').value;
            const topic = document.getElementById('topic').value;
            const source = document.getElementById('source').value;
            const description = document.getElementById('description').value;

            if(!visitorName) {
                alert('Visitor Name cannot be blank');
                return;
            }

            if(!visitorEmail) {
                alert('Visitor Email cannot be blank');
                return;
            }

            if(!topic) {
                alert('Please select a topic');
                return;
            }

            if(!source) {
                alert('Please select a source');
                return;
            }

            if(!description) {
                alert('Description cannot be blank');
                return;
            }

            alert('Thank you, ' + visitorName + ' Your suggestion has been received!');
            document.getElementById('thisForm').reset();
        });