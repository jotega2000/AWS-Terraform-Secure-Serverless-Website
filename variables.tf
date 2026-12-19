variable "aws_region" {
  description = "AWS region for infrastructure deployment"
  type        = string
  default     = "us-east-2"
}

variable "project_name" {
  description = "Name of the portfolio website project"
  type        = string
  default     = "james-smith-portfolio"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "dev"
}
