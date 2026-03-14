pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm install'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test'
      }
    }

    stage('Smoke') {
      steps {
        sh 'node index.js'
      }
    }
  }

  post {
    success {
      echo 'Build, test, and smoke checks completed successfully.'
    }
  }
}
