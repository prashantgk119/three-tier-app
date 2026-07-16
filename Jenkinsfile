pipeline {

    agent any

    stages {

        stage('Clone') {

            steps {

                checkout scm

            }

        }

        stage('Install Backend') {

            steps {

                sh '''

                cd backend

                npm install

                '''

            }

        }

        stage('Restart Backend') {

            steps {

                sh '''

               ssh ubuntu@172.31.41.140 << EOF'

                cd ~/three-tier-app/backend

                npm install

                pm2 restart app || pm2 start server.js --name app

                '

                '''

            }

        }

    }

}
