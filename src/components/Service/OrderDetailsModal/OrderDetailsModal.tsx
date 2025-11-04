import { Close as CloseIcon } from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Alert,
  Snackbar,
} from '@mui/material';
import { OrderDishStatus } from '../../../generated/zesty.types.ts';
import useOrderDetailsModal from './OrderDetailsModal.hook.ts';
import { OrderDetailsModalProps } from './OrderDetailsModal.types.ts';
import { getStatusColor, getDishStatusColor, formatDate } from './OrderDetailsModal.utils.ts';

const OrderDetailsModal = ({ open, onClose, order, orderDishes, onRefresh }: OrderDetailsModalProps) => {
  const {
    handleStatusChange,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
  } = useOrderDetailsModal(onRefresh);

  return (
    <>
      <Dialog open={ open } onClose={ onClose } maxWidth="md" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Box>
              <Typography variant="h5" component="span">
                Order #{ order._id.slice(-6) }
              </Typography>
              <Chip
                label={ order.status }
                color={ getStatusColor(order.status) }
                size="small"
                className="ml-3"
              />
            </Box>
            <IconButton onClick={ onClose } size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          { /* Order Information */ }
          <Box className="mb-6">
            <Typography variant="h6" className="mb-3 font-semibold">
              Order Information
            </Typography>
            <Box className="grid grid-cols-2 gap-4">
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Table
                </Typography>
                <Typography variant="body1">
                  { order.table.name } (Table { order.table.number })
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Section
                </Typography>
                <Typography variant="body1">{ order.table.section }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Waiter
                </Typography>
                <Typography variant="body1">
                  { order.staff.firstName } { order.staff.lastName }
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Payment Method
                </Typography>
                <Typography variant="body1">{ order.paymentMethod }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Created
                </Typography>
                <Typography variant="body1">{ formatDate(order.created) }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Total Price
                </Typography>
                <Typography variant="h6" color="success.main" className="font-bold">
                  ${ order.totalPrice.toFixed(2) }
                </Typography>
              </Box>
            </Box>
          </Box>

          { /* Order Dishes */ }
          <Box>
            <Typography variant="h6" className="mb-3 font-semibold">
              Dishes ({ orderDishes.length })
            </Typography>
            {
              orderDishes.length === 0 ? (
                <Alert severity="info">No dishes have been added to this order yet.</Alert>
              ) : (
                <TableContainer component={ Paper } variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Dish</TableCell>
                        <TableCell align="center">Quantity</TableCell>
                        <TableCell align="right">Price</TableCell>
                        <TableCell align="center">Status</TableCell>
                        <TableCell align="center">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        orderDishes.map((orderDish) => (
                          <TableRow key={ orderDish._id }>
                            <TableCell>
                              <Typography variant="body2" className="font-medium">
                                { orderDish.dish.title }
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Typography variant="body2">{ orderDish.quantity }</Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2">
                            ${ (orderDish.price * orderDish.quantity).toFixed(2) }
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Chip
                                label={ orderDish.status }
                                color={ getDishStatusColor(orderDish.status) }
                                size="small"
                              />
                            </TableCell>
                            <TableCell align="center">
                              <Select
                                size="small"
                                value={ orderDish.status }
                                onChange={ (e: SelectChangeEvent) => handleStatusChange(orderDish._id, e.target.value as OrderDishStatus) }
                                variant="standard"
                              >
                                <MenuItem value={ OrderDishStatus.PENDING }>Pending</MenuItem>
                                <MenuItem value={ OrderDishStatus.COOKING }>Cooking</MenuItem>
                                <MenuItem value={ OrderDishStatus.READY }>Ready</MenuItem>
                                <MenuItem value={ OrderDishStatus.SERVED }>Served</MenuItem>
                                <MenuItem value={ OrderDishStatus.CANCELLED }>Cancelled</MenuItem>
                              </Select>
                            </TableCell>
                          </TableRow>
                        ))
                      }
                    </TableBody>
                  </Table>
                </TableContainer>
              )
            }
          </Box>
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ onClose } variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={ snackbarOpen }
        autoHideDuration={ 3000 }
        onClose={ () => setSnackbarOpen(false) }
        message={ snackbarMessage }
      />
    </>
  );
};

export default OrderDetailsModal;
