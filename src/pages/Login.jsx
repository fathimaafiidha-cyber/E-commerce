import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Container, Form, Button } from "react-bootstrap";

function Login() {
  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
    }),
    onSubmit: (values) => {
      alert("Login successful!")
      // Handle login submission
    }
  });

  return (

    <Container className="mt-5 w-50">

      <h2 className="mb-4 text-center">Login Form</h2>

      <Form onSubmit={formik.handleSubmit}>

        <Form.Group className="mb-3">

          <Form.Label>Email</Form.Label>

          <Form.Control
            type="email"
            name="email"
            placeholder="Enter email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            isInvalid={formik.touched.email && !!formik.errors.email}
          />
          {formik.touched.email && formik.errors.email && (
            <Form.Control.Feedback type="invalid">
              {formik.errors.email}
            </Form.Control.Feedback>
          )}

        </Form.Group>

        <Form.Group className="mb-3">

          <Form.Label>Password</Form.Label>

          <Form.Control
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            isInvalid={formik.touched.password && !!formik.errors.password}
          />
          {formik.touched.password && formik.errors.password && (
            <Form.Control.Feedback type="invalid">
              {formik.errors.password}
            </Form.Control.Feedback>
          )}

        </Form.Group>

        <Button variant="dark" className="w-100" type="submit">
          Login
        </Button>

      </Form>

    </Container>

  );
}

export default Login;