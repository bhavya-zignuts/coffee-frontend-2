pipeline {
  agent any

  environment {
    INSTANCE_IP = '16.176.139.233'
  }

  stages {

    stage('Deploy') {
      steps {
        echo 'Deploying Coffee Frontend...'

        sshagent(credentials: ['zignuts-ubuntu-ssh']) {
          sh '''
            ssh -o StrictHostKeyChecking=no ubuntu@${INSTANCE_IP} \
            sh /apps/coffee/staging-coffee/coffee-frontend/auto-deploy-staging-coffee-frontend.sh
          '''
        }
      }
    }

  }

  post {
    always {
      cleanWs()
    }
  }
}