#!/bin/bash

# Chime Setup Script - Run this to set up Chime for development

echo "🚀 Setting up Chime Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Chime requires MongoDB."
    echo "   Please install MongoDB from https://www.mongodb.com/try/download/community"
    exit 1
fi

echo "✅ MongoDB is installed"

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please update .env with your configuration"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Start MongoDB with:"
    echo "   mongod"
    exit 1
fi

echo "✅ MongoDB is running"

# Start the application
echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the development environment, run:"
echo "   npm run dev"
echo ""
echo "Or run separately:"
echo "   npm run server:dev    # Start backend"
echo "   npm start             # Start frontend"
echo ""
