# open docker desktop in bg 
# in terminal
1. git clone https://github.com/marcft/tic-tac-toe.git
2. cd tic-tac-toe

# create file 
3. create the file "dockerfile" in tic tac toe folder

# code inside file 
4. 
from nginx:latest
copy . ./usr/share/nginx/html
expose 80
cmd ["nginx","-g","daemon off;"]

# again in terminal
1. docker build -t t1 .    
2. docker run -d -p 8080:80 t1

# openn docker desktop
1. open containers
2. click on link like 80:80...