'use client';

import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import { useId } from 'react';
import * as yup from 'yup';
import type { BookingRequest } from '../../lib/rental-api';
import type { BookingFeedback } from '../../hooks/useRentalRequest';
import Icon from '../Icon/Icon';
import styles from './RentalRequestForm.module.css';

type RentalRequestFormProps = {
  feedback: BookingFeedback | null;
  clearFeedback: () => void;
  onSubmit: (values: BookingRequest) => Promise<boolean>;
};

const initialValues: BookingRequest = {
  name: '',
  email: '',
  comment: '',
};

const validationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .matches(/\p{L}/u, 'Please enter your name.')
    .required('Please enter your name.'),
  email: yup
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .required('Please enter your email.'),
  comment: yup.string().trim().required('Comment is required.'),
});

type FieldErrorProps = {
  id: string;
  message: string;
};

function FieldError({ id, message }: FieldErrorProps) {
  return (
    <>
      <Icon
        className={styles.errorIcon}
        name="field-error"
        width={24}
        height={24}
      />
      <span className={styles.fieldErrorMessage} id={id}>
        {message}
      </span>
    </>
  );
}

export default function RentalRequestForm({
  feedback,
  clearFeedback,
  onSubmit,
}: RentalRequestFormProps) {
  const fieldId = useId();

  async function handleSubmit(
    values: BookingRequest,
    { resetForm }: FormikHelpers<BookingRequest>
  ) {
    if (await onSubmit(values)) {
      resetForm();
    }
  }

  return (
    <section className={styles.formCard}>
      <div className={styles.formHeading}>
        <h2>Book your car now</h2>
        <p>Stay connected! We are always ready to help you.</p>
      </div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, isSubmitting }) => {
          const nameError = touched.name ? errors.name : undefined;
          const emailError = touched.email ? errors.email : undefined;
          const commentError = touched.comment ? errors.comment : undefined;

          return (
            <Form
              className={styles.bookingForm}
              onChange={clearFeedback}
              noValidate
            >
              <label
                className={`${styles.field} ${nameError ? styles.fieldWithError : ''}`}
              >
                <span className={styles.visuallyHidden}>Name</span>
                <Field
                  id={`${fieldId}-name`}
                  className={nameError ? styles.invalidControl : undefined}
                  autoComplete="name"
                  name="name"
                  type="text"
                  placeholder={nameError ? ' ' : 'Name*'}
                  aria-required="true"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={
                    nameError ? `${fieldId}-name-error` : undefined
                  }
                />
                <span className={styles.floatingLabel} aria-hidden="true">
                  Name*
                </span>
                <ErrorMessage name="name">
                  {message => (
                    <FieldError
                      id={`${fieldId}-name-error`}
                      message={message}
                    />
                  )}
                </ErrorMessage>
              </label>
              <label
                className={`${styles.field} ${emailError ? styles.fieldWithError : ''}`}
              >
                <span className={styles.visuallyHidden}>Email</span>
                <Field
                  id={`${fieldId}-email`}
                  className={emailError ? styles.invalidControl : undefined}
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder={emailError ? ' ' : 'Email*'}
                  aria-required="true"
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={
                    emailError ? `${fieldId}-email-error` : undefined
                  }
                />
                <span className={styles.floatingLabel} aria-hidden="true">
                  Email*
                </span>
                <ErrorMessage name="email">
                  {message => (
                    <FieldError
                      id={`${fieldId}-email-error`}
                      message={message}
                    />
                  )}
                </ErrorMessage>
              </label>
              <label
                className={`${styles.field} ${commentError ? styles.fieldWithError : ''}`}
              >
                <span className={styles.visuallyHidden}>Comment</span>
                <Field
                  as="textarea"
                  id={`${fieldId}-comment`}
                  className={commentError ? styles.invalidControl : undefined}
                  name="comment"
                  placeholder={commentError ? ' ' : 'Comment'}
                  rows={3}
                  aria-required="true"
                  aria-invalid={Boolean(commentError)}
                  aria-describedby={
                    commentError ? `${fieldId}-comment-error` : undefined
                  }
                />
                <span className={styles.floatingLabel} aria-hidden="true">
                  Comment
                </span>
                <ErrorMessage name="comment">
                  {message => (
                    <FieldError
                      id={`${fieldId}-comment-error`}
                      message={message}
                    />
                  )}
                </ErrorMessage>
              </label>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send'}
              </button>
            </Form>
          );
        }}
      </Formik>
      {feedback && (
        <p
          className={
            feedback.type === 'success'
              ? styles.successMessage
              : styles.errorMessage
          }
          role={feedback.type === 'success' ? 'status' : 'alert'}
        >
          {feedback.message}
        </p>
      )}
    </section>
  );
}
